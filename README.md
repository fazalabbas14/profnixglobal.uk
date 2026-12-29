# Profnix Global | Cloudflare-only Next.js project

This repository converts the original React + Vite frontend and Express backend into a **Next.js App Router + TypeScript** application deployed as one Cloudflare Worker. Render and a separately hosted backend are not required.

## Included website features

- Home page and existing visual design, content, imagery, components, and responsive styles.
- Markets dashboard with category filtering, search, quote status, source attribution, timestamps, charts, and instrument detail pages.
- Existing quote providers: Binance, CoinGecko fallback, Frankfurter / ECB, Twelve Data, and Finnhub.
- Market status labels remain honest: `Live`, `Delayed`, `Reference`, `Market Closed`, and `Unavailable`. The application does not invent prices.
- Existing Services, About, Insights, FAQ, and Contact pages.
- Home page contact form and Contact page form.
- New `/become-consultant` application page and separate application form.
- Both enquiry types persist in Cloudflare D1 and send an email notification to `support@profnixglobal.uk` through Hostinger SMTP.
- API endpoints run inside the Next.js Worker. Market snapshots are cached in D1. The market dashboard uses periodic REST refreshes instead of an Express process-held SSE broadcaster.
- Server-side validation, honeypot anti-spam field, IP-based rate limiting, and secure secrets configuration.

## Stack

| Layer | Technology |
|---|---|
| Full-stack framework | Next.js 16 App Router |
| UI | React 19, existing JSX components, TypeScript route/API files |
| Cloud runtime | Cloudflare Workers with `nodejs_compat` |
| Next.js Worker adapter | `@opennextjs/cloudflare` |
| Database | Cloudflare D1 (forms + shared market snapshot cache) |
| Mailbox / outbound email | Hostinger SMTP over TLS on port 465 using Workers TCP sockets |
| Charts | Recharts |
| Icons | Lucide React |
| Validation | Zod |

The Cloudflare adapter is OpenNext so this project runs the real Next.js framework rather than a separate Express process. Cloudflare currently recommends vinext for new Next.js Workers projects, while OpenNext remains a documented deployment path with support for App Router, Route Handlers, SSR, SSG, and other Next.js features. This project deliberately uses the standard Next.js runtime to stay aligned with the `profnix.org` reference architecture. Verify adapter compatibility when upgrading Next.js. See the Cloudflare docs linked below.

## Local development

Requirements: Node.js 20.9+ and npm.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

The public market feeds can work without paid API keys. Licensed providers remain disabled until their server-side keys are configured. Local `next dev` does not emulate D1 or Cloudflare TCP sockets; use Wrangler preview for Cloudflare-runtime testing.

## Cloudflare setup

### 1. Install dependencies and authenticate

```bash
npm install
npx wrangler login
```

### 2. Create D1

```bash
npx wrangler d1 create profnixglobal-db
```

Copy the `database_id` returned by Wrangler into `wrangler.jsonc`, replacing `REPLACE_WITH_D1_DATABASE_ID`.

### 3. Apply the database migration

For a local Wrangler database:

```bash
npm run db:migrate:local
```

For production D1:

```bash
npm run db:migrate:remote
```

This creates `form_submissions`, `form_rate_limits`, and `runtime_cache` tables.

### 4. Configure Hostinger SMTP secret

The mailbox needs to exist in Hostinger first. Set the SMTP password as a Cloudflare Worker secret. Never commit it to GitHub or paste it into source files.

```bash
npx wrangler secret put SMTP_PASS
```

The non-secret settings are already in `wrangler.jsonc`:

```text
SMTP_HOST=smtp.hostinger.com
SMTP_PORT=465
SMTP_USER=support@profnixglobal.uk
SMTP_FROM=Profnix Global <support@profnixglobal.uk>
CONTACT_RECIPIENT_EMAIL=support@profnixglobal.uk
```

Hostinger documents implicit SSL on port 465 and TLS/STARTTLS on port 587. This project uses port 465. It sends from the authenticated `support@profnixglobal.uk` mailbox and sets the visitor's email as `Reply-To`.

For local Wrangler testing, copy `.dev.vars.example` to `.dev.vars` and set the mailbox password there. `.dev.vars` is gitignored.

### 5. Configure optional licensed market feeds

Use Wrangler secrets, not `NEXT_PUBLIC_` variables:

```bash
npx wrangler secret put TWELVE_DATA_API_KEY
npx wrangler secret put FINNHUB_API_KEY
```

You can set the corresponding tier variables in `wrangler.jsonc` (for example `TWELVE_DATA_TIER=delayed`). A provider only reports `Live` or `Delayed` according to the configured provider tier and market session logic.

### 6. Preview on Cloudflare's local runtime

```bash
npm run preview
```

This builds the Next.js application using OpenNext and starts Wrangler's Worker runtime. It is the important compatibility test before production deployment.

### 7. Deploy

```bash
npm run deploy
```

Deploy first to the `workers.dev` address. Test page navigation, quotes, form validation, D1 persistence, and SMTP email delivery. Then add `profnixglobal.uk` as a Custom Domain for this Worker in Cloudflare's Workers & Pages dashboard. Add `www.profnixglobal.uk` as a redirect or a second custom domain if required by your preferred canonical URL.

## API routes

| Method | Route | Purpose |
|---|---|---|
| GET | `/api/health` | Worker and provider health |
| GET | `/api/markets` | Market snapshot, optional `category` and `search` query parameters |
| GET | `/api/markets/:symbol` | Single instrument quote |
| GET | `/api/markets/:symbol/history?range=7d` | Historical market data |
| POST | `/api/contact` | Website enquiry / consultation submission |
| POST | `/api/consultant-applications` | Consultant application submission |

No public API endpoint is provided for reading submitted forms. Review submissions privately using the Cloudflare D1 dashboard or Wrangler SQL query:

```bash
npx wrangler d1 execute profnixglobal-db --remote --command "SELECT reference_id, submission_type, full_name, email, submitted_at, email_status FROM form_submissions ORDER BY submitted_at DESC LIMIT 50"
```

The full submission payload is stored in `payload_json`. Keep D1 access limited to trusted administrators.

## Important operating notes

1. **Email delivery:** form data is saved to D1 before the SMTP notification is attempted. A mail failure therefore does not erase a valid enquiry. Check `email_status` in D1 if a notification is missing.
2. **Hostinger SMTP connectivity:** Workers supports outbound TCP sockets and TLS; Cloudflare blocks outbound SMTP port 25. This integration uses Hostinger's port 465. Test the mailbox connection in Wrangler preview before launch.
3. **Free-plan limits:** Workers Free currently allows 100,000 requests/day and 10 ms CPU time per request. D1 Free currently includes 5 million rows read/day, 100,000 rows written/day, and 5 GB total storage. These are quotas, not a promise of unlimited use. See current Cloudflare pricing and limit pages before launch.
4. **Market data:** Binance/CoinGecko and Frankfurter public endpoints are enabled by default. Twelve Data and Finnhub require keys and provider entitlements. Some instrument classes will correctly show `Unavailable` without an eligible provider.
5. **Consultant application:** this version collects profile details, experience, credentials, and LinkedIn/portfolio URLs. It does not upload CV files. A future CV upload can be added with Cloudflare R2.
6. **Legal/financial content:** the original migration plan flags legal entity details, regulated claims, account terms, testimonials, and legal policies for owner verification. Do not publish unverified licence or performance claims.

## Security checklist before public launch

- Set `SMTP_PASS` with `wrangler secret put`.
- Replace the D1 placeholder in `wrangler.jsonc` and apply migrations remotely.
- Add licensed market API keys as Worker secrets if you have active provider plans.
- Review privacy notice, Terms, risk disclosures, and legal entity / regulatory content with the appropriate responsible parties.
- Test form submissions and verify emails arrive at `support@profnixglobal.uk`.
- Keep the D1 dashboard and Wrangler credentials private.

## Official documentation

- [Cloudflare: Deploy Next.js on Workers](https://developers.cloudflare.com/workers/framework-guides/web-apps/nextjs/)
- [Cloudflare: OpenNext adapter](https://developers.cloudflare.com/workers/framework-guides/web-apps/opennext/)
- [Cloudflare: TCP sockets](https://developers.cloudflare.com/workers/runtime-apis/tcp-sockets/)
- [Cloudflare: Workers limits](https://developers.cloudflare.com/workers/platform/limits/)
- [Cloudflare: D1 pricing](https://developers.cloudflare.com/d1/platform/pricing/)
- [Hostinger: SMTP configuration](https://www.hostinger.com/support/1575756-how-to-get-email-account-configuration-details-for-hostinger-email/)
