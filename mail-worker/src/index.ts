type EmailAddress = {
  email: string;
  name: string;
};

type EmailSendBinding = {
  send(message: {
    to: string | EmailAddress | Array<string | EmailAddress>;
    from: string | EmailAddress;
    replyTo?: string | EmailAddress;
    subject: string;
    text?: string;
    html?: string;
  }): Promise<{ messageId: string }>;
};

type Env = {
  EMAIL: EmailSendBinding;
  EMAIL_FROM: string;
  EMAIL_FROM_NAME?: string;
  CONTACT_RECIPIENT_EMAIL: string;
};

type MailRequest = {
  subject: string;
  text: string;
  replyTo?: string;
};

function safeHeader(value: string) {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

function getErrorDetails(error: unknown) {
  if (error instanceof Error) {
    const code = 'code' in error ? String((error as Error & { code?: unknown }).code ?? '') : '';
    return { message: error.message, code: code || undefined };
  }
  return { message: 'Cloudflare Email Service delivery failed.' };
}

async function sendEmail(env: Env, mail: MailRequest) {
  if (!env.EMAIL || typeof env.EMAIL.send !== 'function') {
    throw new Error('Cloudflare Email Sending binding EMAIL is not configured.');
  }
  if (!env.EMAIL_FROM || !env.CONTACT_RECIPIENT_EMAIL) {
    throw new Error('Email sender or recipient is not configured on the mailer Worker.');
  }

  const result = await env.EMAIL.send({
    from: {
      email: env.EMAIL_FROM,
      name: env.EMAIL_FROM_NAME || 'Profnix Global'
    },
    to: env.CONTACT_RECIPIENT_EMAIL,
    ...(mail.replyTo ? { replyTo: safeHeader(mail.replyTo) } : {}),
    subject: safeHeader(mail.subject),
    text: mail.text
  });

  return { sent: true as const, messageId: result.messageId };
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
        typeof body.subject !== 'string' || body.subject.length < 1 || body.subject.length > 300 ||
        typeof body.text !== 'string' || body.text.length < 1 || body.text.length > 20_000 ||
        (body.replyTo !== undefined && (typeof body.replyTo !== 'string' || body.replyTo.length > 200))
      ) {
        return Response.json({ sent: false, reason: 'Invalid mail request.' }, { status: 400 });
      }

      const result = await sendEmail(env, body as MailRequest);
      return Response.json(result);
    } catch (error) {
      const details = getErrorDetails(error);
      console.error('[mailer-worker] Cloudflare Email Service delivery failed:', details);
      return Response.json(
        { sent: false, reason: details.message, code: details.code },
        { status: 502 }
      );
    }
  }
};
