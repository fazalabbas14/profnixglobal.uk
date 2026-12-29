import { Suspense } from 'react';
import { MarketsPage } from '@/src/site-pages/MarketsPage.jsx';
import { MarketProvider } from '@/src/hooks/MarketContext.jsx';

export const metadata = {
  title: 'Global Markets',
  description: 'Explore market quotes, historical trends, and instruments across global asset classes.'
};
export const dynamic = 'force-dynamic';

export default function Page() {
  return (
    <MarketProvider>
      <Suspense fallback={<section className="section"><div className="container">Loading markets…</div></section>}>
        <MarketsPage />
      </Suspense>
    </MarketProvider>
  );
}
