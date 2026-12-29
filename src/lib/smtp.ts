export type SmtpOptions = {
  subject: string;
  text: string;
  replyTo?: string;
};

type MailerFetcher = {
  fetch(input: RequestInfo | URL, init?: RequestInit): Promise<Response>;
};

/**
 * Calls the private Cloudflare mailer Worker through a Service Binding.
 * No cloudflare:* module is imported into the Next.js/OpenNext application.
 */
export async function sendHostingerEmail(
  options: SmtpOptions,
  mailer: MailerFetcher | undefined
): Promise<{ sent: boolean; reason?: string }> {
  if (!mailer || typeof mailer.fetch !== 'function') {
    return { sent: false, reason: 'The MAILER service binding is not configured.' };
  }

  const response = await mailer.fetch('https://mailer.internal/send', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(options)
  });

  const result = await response.json().catch(() => null) as
    | { sent?: boolean; error?: string; reason?: string }
    | null;

  if (!response.ok || !result?.sent) {
    return {
      sent: false,
      reason: result?.reason || result?.error || `Mailer Worker returned HTTP ${response.status}.`
    };
  }

  return { sent: true };
}
