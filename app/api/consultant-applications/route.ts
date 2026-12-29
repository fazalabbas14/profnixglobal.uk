import { z } from 'zod';
import { getWorkerBindings } from '@/src/lib/cloudflare';
import { configureEnv } from '@/src/backend/config/env.js';
import { persistAndNotify, rateLimitForm } from '@/src/lib/form-submission';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const optionalUrl = z.string().trim().max(500).optional().default('').refine((value) => !value || /^https:\/\//i.test(value), 'Please enter a valid HTTPS URL.');
const schema = z.object({
  fullName: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(160),
  phone: z.string().trim().max(40).optional().default(''),
  location: z.string().trim().min(2).max(120),
  expertise: z.string().trim().min(2).max(120),
  yearsExperience: z.preprocess(
    (value) => value === '' || value === null || value === undefined ? Number.NaN : Number(value),
    z.number().int().min(0).max(60)
  ),
  linkedinUrl: optionalUrl,
  portfolioUrl: optionalUrl,
  certifications: z.string().trim().max(1000).optional().default(''),
  message: z.string().trim().min(30).max(3000),
  consent: z.literal(true, { errorMap: () => ({ message: 'Please confirm the privacy notice.' }) }),
  website: z.string().max(0).optional().default('')
});

export async function POST(request: Request) {
  try {
    const bindings = await getWorkerBindings();
    configureEnv(bindings);
    const body = await request.json();
    if (typeof body?.website === 'string' && body.website.trim()) {
      return Response.json({ success: true, referenceId: 'PFX-RECEIVED', message: 'Thank you. Your application has been received.' });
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
    if (!bindings.DB) return Response.json({ error: 'Configuration Error', message: 'The application database is not configured yet.' }, { status: 503 });
    if (!await rateLimitForm(bindings.DB, request, 'consultant')) {
      return Response.json({ error: 'Too Many Requests', message: 'Too many applications from this connection. Please try again later.' }, { status: 429 });
    }
    const result = await persistAndNotify({
      db: bindings.DB, bindings, submissionType: 'consultant_application', fullName: data.fullName, email: data.email,
      payload: data, subject: `[Profnix Global] Consultant application: ${data.expertise}`,
      body: `New consultant application\n\nName: ${data.fullName}\nEmail: ${data.email}\nPhone: ${data.phone || 'Not provided'}\nLocation: ${data.location}\nExpertise: ${data.expertise}\nExperience: ${data.yearsExperience} years\nLinkedIn: ${data.linkedinUrl || 'Not provided'}\nPortfolio: ${data.portfolioUrl || 'Not provided'}\nCertifications: ${data.certifications || 'Not provided'}\n\nProfessional summary:\n${data.message}`
    });
    return Response.json({ success: true, ...result, message: 'Your consultant application has been received. Our team will review your profile and contact you if there is a suitable opportunity.' }, { status: 201 });
  } catch (error) {
    console.error('[consultant-api] submission failed', error);
    return Response.json({ error: 'Internal Server Error', message: 'We could not submit your application right now. Please try again.' }, { status: 500 });
  }
}
