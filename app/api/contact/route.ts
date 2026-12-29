import { z } from 'zod';
import { getWorkerBindings } from '@/src/lib/cloudflare';
import { configureEnv } from '@/src/backend/config/env.js';
import { persistAndNotify, rateLimitForm } from '@/src/lib/form-submission';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const topics = [
  'General Inquiry',
  'Account Consultation',
  'Global Markets Brokerage',
  'Cryptocurrency & Digital Assets',
  'Private Client & VIP Desk'
] as const;

const schema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your full name.').max(120),
  email: z.string().trim().email('Please provide a valid email address.').max(160),
  phone: z.string().trim().max(40).optional().default(''),
  company: z.string().trim().max(120).optional().default(''),
  topic: z.enum(topics),
  preferredTime: z.string().trim().max(80).optional().default(''),
  message: z.string().trim().min(12, 'Please share a brief summary (at least 12 characters).').max(2000),
  consent: z.literal(true, { errorMap: () => ({ message: 'Please acknowledge the privacy notice.' }) }),
  website: z.string().max(0).optional().default('')
});

export async function POST(request: Request) {
  try {
    const bindings = await getWorkerBindings();
    configureEnv(bindings);
    const body = await request.json();
    if (typeof body?.website === 'string' && body.website.trim()) {
      return Response.json({ success: true, referenceId: 'PFX-RECEIVED', message: 'Thank you. Your inquiry has been received.' });
    }
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] || 'form');
        if (!fieldErrors[key]) fieldErrors[key] = issue.message;
      }
      return Response.json({ error: 'Validation Error', message: 'Please review the highlighted fields and try again.', fieldErrors }, { status: 400 });
    }
    const { website: _website, ...data } = parsed.data;
    if (!bindings.DB) return Response.json({ error: 'Configuration Error', message: 'The enquiry database is not configured yet.' }, { status: 503 });
    if (!await rateLimitForm(bindings.DB, request, 'contact')) {
      return Response.json({ error: 'Too Many Requests', message: 'Too many submissions. Please try again later.' }, { status: 429 });
    }

    const result = await persistAndNotify({
      db: bindings.DB, bindings, submissionType: 'contact', fullName: data.fullName, email: data.email,
      payload: data, subject: `[Profnix Global] Website enquiry: ${data.topic}`,
      body: `Website contact enquiry\n\nName: ${data.fullName}\nEmail: ${data.email}\nPhone: ${data.phone || 'Not provided'}\nCompany: ${data.company || 'Not provided'}\nTopic: ${data.topic}\nPreferred contact time: ${data.preferredTime || 'Not specified'}\n\nMessage:\n${data.message}`
    });
    return Response.json({ success: true, ...result, message: 'Thank you. Your enquiry has been received. Our team will contact you soon.' }, { status: 201 });
  } catch (error) {
    console.error('[contact-api] submission failed', error);
    return Response.json({ error: 'Internal Server Error', message: 'We could not submit your enquiry right now. Please try again.' }, { status: 500 });
  }
}
