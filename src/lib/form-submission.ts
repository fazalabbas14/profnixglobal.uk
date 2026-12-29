import { sendHostingerEmail } from './smtp';

export async function rateLimitForm(db: any, request: Request, formType: string) {
  const ip = request.headers.get('cf-connecting-ip') || 'unknown';
  const rawKey = `${formType}:${ip}`;
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(rawKey));
  const keyHash = Array.from(new Uint8Array(digest)).map((byte) => byte.toString(16).padStart(2, '0')).join('');
  const now = Date.now();
  const windowMs = 15 * 60 * 1000;
  const current = await db.prepare('SELECT window_started_at, request_count FROM form_rate_limits WHERE key_hash = ?')
    .bind(keyHash).first();

  if (current && now - Number(current.window_started_at) < windowMs && Number(current.request_count) >= 6) {
    return false;
  }

  if (!current || now - Number(current.window_started_at) >= windowMs) {
    await db.prepare(`INSERT INTO form_rate_limits (key_hash, window_started_at, request_count)
      VALUES (?, ?, 1)
      ON CONFLICT(key_hash) DO UPDATE SET window_started_at = excluded.window_started_at, request_count = 1`)
      .bind(keyHash, now).run();
  } else {
    await db.prepare('UPDATE form_rate_limits SET request_count = request_count + 1 WHERE key_hash = ?')
      .bind(keyHash).run();
  }
  return true;
}

export async function persistAndNotify({
  db,
  bindings,
  submissionType,
  fullName,
  email,
  payload,
  subject,
  replyTo = email,
  body
}: {
  db: any;
  bindings: Record<string, any>;
  submissionType: 'contact' | 'consultant_application';
  fullName: string;
  email: string;
  payload: Record<string, unknown>;
  subject: string;
  replyTo?: string;
  body: string;
}) {
  const now = new Date().toISOString();
  const referenceId = `PFX-${Date.now().toString(36).toUpperCase()}-${crypto.randomUUID().slice(0, 4).toUpperCase()}`;
  const id = crypto.randomUUID();

  await db.prepare(`INSERT INTO form_submissions
    (id, reference_id, submission_type, full_name, email, payload_json, submitted_at, email_status)
    VALUES (?, ?, ?, ?, ?, ?, ?, 'pending')`)
    .bind(id, referenceId, submissionType, fullName, email, JSON.stringify(payload), now).run();

  let emailSent = false;
  let emailError = '';
  try {
    const result = await sendHostingerEmail({
      replyTo,
      subject: `${subject} [${referenceId}]`,
      text: `${body}\n\nReference: ${referenceId}\nReceived: ${now}\nApplicant / sender: ${fullName}\nReply email: ${email}`
    }, bindings.MAILER);
    emailSent = result.sent;
    if (!emailSent) emailError = result.reason || 'SMTP is not configured.';
  } catch (error) {
    emailError = error instanceof Error ? error.message.slice(0, 500) : 'SMTP delivery failed.';
    console.error('[form-notification] Hostinger SMTP delivery failed', { referenceId, error: emailError });
  }

  await db.prepare('UPDATE form_submissions SET email_status = ?, email_error = ? WHERE id = ?')
    .bind(emailSent ? 'sent' : 'failed', emailSent ? null : emailError || 'SMTP not configured', id).run();

  return { referenceId, submittedAt: now, emailDispatched: emailSent };
}
