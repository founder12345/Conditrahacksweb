# Conditra Hacks

A standalone Paris student community site using Next.js App Router, TypeScript, Tailwind CSS, Lucide and locally served Inter. The mark comes from Conditra’s public /conditra-hacks-logo.svg. The tower is an original Blender render with SVG orbits, with illustrative connections and no member data.

## Development

Use Node 24 and run `npm ci`, then `npm run dev`. Run `npm test` for ESLint and TypeScript and `npm run build` for the production bundle. Run `npm start` after building.

## Vercel

Use the existing Conditra Hacks Vercel project. Configuration is read at build time. Redeploy after changes.

| Variable | Purpose |
| --- | --- |
| SITE_URL | Canonical HTTPS origin without a trailing slash. Defaults to the Vercel project production URL and falls back to localhost for local development. |
| LINKEDIN_URL | Verified organization HTTPS LinkedIn URL. The link stays hidden until set. |
| FEE_INFO | Approved FAQ response about fees. |
| TIME_INFO | Approved FAQ response about time commitment. |
| HACKS_EMAIL | Optional footer contact address. |
| RETENTION_NOTICE | Approved public sentence stating when applications are deleted. |
| REVIEW_APPROVED | Set to true only after appropriate adult and legal review of collection, privacy disclosures, consent requirements and retention for minors. |

## Application delivery

In the existing Vercel project's environment settings, add these server-side variables and redeploy. Verify your sending domain in Resend before selecting the sender.

| Variable | Value |
| --- | --- |
| RESEND_API_KEY | Resend sending API key |
| APPLICATION_FROM | Sender address on the verified domain |
| UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN | HTTPS REST endpoint and write token from your Upstash Redis database |
| RATE_LIMIT_SECRET | Random secret of at least 32 bytes, used to hash network identifiers |

The homepage and form show applications as open only after server settings, REVIEW_APPROVED and RETENTION_NOTICE are supplied. Without them the questions are available to preview and the API returns 503. Complete the adult and legal privacy review before opening collection. Apply the published deletion policy to the inbox and email provider.

POST /api/applications validates fields and sends plain text to elyas.mudes@icloud.com. The API acknowledges only after Resend accepts the message. Monitor delivery and bounce events in Resend. The site stores no application records. Redis stores an hourly attempt count under a hashed network identifier for one hour. Five valid attempts per hour are allowed per network. The browser uses a stable idempotency key when retrying unchanged answers.

## Hero artwork

The 3D model uses Blender 4.3 Cycles. To regenerate the transparent WebP from the repository root with Blender and ImageMagick installed, run

```sh
blender -b -t 2 -P design/tower.py -- 1800 12
convert /tmp/tower.png -resize 1500x1500 -quality 93 public/tower.webp
```

The SVG in `app/Network.tsx` places the two halves of each orbit behind and in front of the render. Adjust its contact shadows if changing the camera.
