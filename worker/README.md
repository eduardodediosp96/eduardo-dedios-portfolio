# Guided contact

By default, visitors review a draft and send it in their own email app. No message is submitted to the Worker in this mode.

For direct delivery, register a Cloudflare Turnstile widget for the portfolio hostname and verify a sender domain in Resend. In this directory, use Wrangler with a Cloudflare account to deploy the Worker and configure the following runtime values through the dashboard or `wrangler secret put NAME`.

- `PORTFOLIO_ORIGIN` is the exact HTTPS origin without a trailing slash or path.
- `CONTACT_FROM` is the verified sender address.
- `CONTACT_TO` is the fixed destination address.
- `TURNSTILE_SECRET` and `RESEND_API_KEY` stay on the Worker.

Set only the public `VITE_CONTACT_ENDPOINT` (Worker URL ending in /contact) and `VITE_TURNSTILE_SITE_KEY` in the frontend build environment, then rebuild. Omit both to restore draft mode.

Run `node --test worker/contact.test.mjs` from the repository root for offline tests. A successful response means Resend accepted the request. Inbox delivery is separate.
