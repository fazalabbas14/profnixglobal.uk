export const metadata = { title: 'Contact & Book a Consultation', description: 'Contact Profnix Global for multi-asset brokerage services and consultation enquiries.' };
import { Suspense } from 'react';
import { ContactPage } from '@/src/site-pages/ContactPage.jsx';
export const dynamic = 'force-dynamic';
export default function Page() {
  return <Suspense fallback={<section className="section"><div className="container">Loading contact form…</div></section>}><ContactPage /></Suspense>;
}
