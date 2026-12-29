import { connect } from 'cloudflare:sockets';

type Env = {
  SMTP_HOST: string;
  SMTP_PORT: string;
  SMTP_USER: string;
  SMTP_PASS: string;
  SMTP_FROM: string;
  CONTACT_RECIPIENT_EMAIL: string;
};

type MailRequest = {
  subject: string;
  text: string;
  replyTo?: string;
};

function toBase64(value: string) {
  const bytes = new TextEncoder().encode(value);
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) binary += String.fromCharCode(bytes[i]);
  return btoa(binary);
}

function safeHeader(value: string) {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

function encodeMimeSubject(value: string) {
  return `=?UTF-8?B?${toBase64(value)}?=`;
}

async function sendSmtpEmail(env: Env, mail: MailRequest) {
  if (!env.SMTP_HOST || !env.SMTP_USER || !env.SMTP_PASS || !env.CONTACT_RECIPIENT_EMAIL) {
    throw new Error('SMTP configuration is incomplete on the mailer Worker.');
  }

  const socket = connect(
    { hostname: env.SMTP_HOST, port: Number(env.SMTP_PORT || 465) },
    { secureTransport: 'on', allowHalfOpen: false }
  );
  const reader = socket.readable.getReader();
  const writer = socket.writable.getWriter();
  const decoder = new TextDecoder();
  const encoder = new TextEncoder();
  let buffer = '';

  const readLine = async () => {
    while (!buffer.includes('\r\n')) {
      const chunk = await reader.read();
      if (chunk.done) throw new Error('SMTP server closed the connection unexpectedly.');
      buffer += decoder.decode(chunk.value, { stream: true });
      if (buffer.length > 32_768) throw new Error('SMTP response was unexpectedly large.');
    }
    const index = buffer.indexOf('\r\n');
    const line = buffer.slice(0, index);
    buffer = buffer.slice(index + 2);
    return line;
  };

  const readResponse = async () => {
    const lines: string[] = [];
    let line = await readLine();
    lines.push(line);
    const code = Number(line.slice(0, 3));
    if (!Number.isInteger(code)) throw new Error(`Unexpected SMTP response: ${line}`);
    while (line[3] === '-') {
      line = await readLine();
      lines.push(line);
    }
    return { code, text: lines.join('\n') };
  };

  const command = async (value: string, accepted: number[]) => {
    await writer.write(encoder.encode(`${value}\r\n`));
    const response = await readResponse();
    if (!accepted.includes(response.code)) {
      throw new Error(`SMTP command failed (${response.code}): ${response.text}`);
    }
    return response;
  };

  try {
    await socket.opened;
    const greeting = await readResponse();
    if (greeting.code !== 220) throw new Error(`SMTP greeting failed: ${greeting.text}`);

    await command('EHLO profnixglobal.uk', [250]);
    await command('AUTH LOGIN', [334]);
    await command(toBase64(env.SMTP_USER), [334]);
    await command(toBase64(env.SMTP_PASS), [235]);
    await command(`MAIL FROM:<${env.SMTP_USER}>`, [250]);
    await command(`RCPT TO:<${env.CONTACT_RECIPIENT_EMAIL}>`, [250, 251]);
    await command('DATA', [354]);

    const headers = [
      `From: ${safeHeader(env.SMTP_FROM || env.SMTP_USER)}`,
      `To: ${safeHeader(env.CONTACT_RECIPIENT_EMAIL)}`,
      mail.replyTo ? `Reply-To: ${safeHeader(mail.replyTo)}` : '',
      `Subject: ${encodeMimeSubject(safeHeader(mail.subject))}`,
      'MIME-Version: 1.0',
      'Content-Type: text/plain; charset=UTF-8',
      'Content-Transfer-Encoding: base64'
    ].filter(Boolean);

    const encodedBody = toBase64(mail.text).match(/.{1,76}/g)?.join('\r\n') || '';
    const message = `${headers.join('\r\n')}\r\n\r\n${encodedBody}`
      .split('\r\n')
      .map((line) => line.startsWith('.') ? `.${line}` : line)
      .join('\r\n');

    await writer.write(encoder.encode(`${message}\r\n.\r\n`));
    const accepted = await readResponse();
    if (accepted.code !== 250) throw new Error(`SMTP message rejected: ${accepted.text}`);
    await command('QUIT', [221]);
    return { sent: true as const };
  } finally {
    try { await socket.close(); } catch { /* ignore close errors */ }
    try { reader.releaseLock(); } catch { /* ignore */ }
    try { writer.releaseLock(); } catch { /* ignore */ }
  }
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (request.method !== 'POST' || url.pathname !== '/send') {
      return Response.json({ error: 'Not Found' }, { status: 404 });
    }

    try {
      const body = await request.json() as Partial<MailRequest>;
      if (
        typeof body.subject !== 'string' || body.subject.length > 300 ||
        typeof body.text !== 'string' || body.text.length > 20_000 ||
        (body.replyTo !== undefined && (typeof body.replyTo !== 'string' || body.replyTo.length > 200))
      ) {
        return Response.json({ sent: false, reason: 'Invalid mail request.' }, { status: 400 });
      }

      const result = await sendSmtpEmail(env, body as MailRequest);
      return Response.json(result);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'SMTP delivery failed.';
      console.error('[mailer-worker] SMTP delivery failed:', message);
      return Response.json({ sent: false, reason: message }, { status: 502 });
    }
  }
};
