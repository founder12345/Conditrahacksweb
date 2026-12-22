# Conditra Hacks

A standalone Paris student community site using Next.js App Router, TypeScript, Tailwind CSS, Lucide and locally served Inter. The mark comes from Conditra’s public /conditra-hacks-logo.svg. The tower is an original Blender render with SVG orbits, with illustrative connections and no member data.

## Development

Use Node 24 and run `npm ci`, then `npm run dev`. Run `npm test` for ESLint and TypeScript and `npm run build` for the production bundle. Run `npm start` after building.

## Vercel

After founder approval, import this repository using the Next.js preset, root directory and default build settings. Configuration is read at build time. Redeploy after changes.

| Variable | Purpose |
| --- | --- |
| SITE_URL | Canonical HTTPS origin without a trailing slash. Defaults to the Vercel project production URL and falls back to https://conditrahacksweb.vercel.app. Set this explicitly for a custom domain. |
| LINKEDIN_URL | Verified organization HTTPS LinkedIn URL. The link stays hidden until set. |
| FEE_INFO | Approved FAQ response about fees. |
| TIME_INFO | Approved FAQ response about time commitment. |
| HACKS_EMAIL | Official application inbox. Visible to visitors once enabled. |
| RETENTION_NOTICE | Approved public sentence stating when applications are deleted. |
| REVIEW_APPROVED | Set to true only after appropriate adult and legal review of collection, privacy disclosures, consent requirements and retention for minors. |

## Application privacy

The application form stays closed unless the last three settings are supplied, including a valid inbox and explicit approval. There is no application API, database or analytics. Answers stay in the browser until the visitor opens a mail draft. The applicant must send it manually. Mail clients can truncate long drafts or be unavailable. The inbox is also shown for direct email.

Before enabling, confirm the review process and eligibility copy. Check hosting and email provider privacy terms, restrict mailbox access to authorized reviewers, enable MFA and establish a deletion schedule covering copies, backups and trash. Reviewers must handle access and deletion requests and enforce the published retention window. Verify the form on staging using synthetic data, including required fields, optional link validation and draft contents. Never put applicant data in GitHub or deployment logs.

## Hero artwork

The 3D model uses Blender 4.3 Cycles. To regenerate the transparent WebP from the repository root with Blender and ImageMagick installed, run

```sh
blender -b -t 2 -P design/tower.py -- 1800 12
convert /tmp/tower.png -resize 1500x1500 -quality 93 public/tower.webp
```

The SVG in `app/Network.tsx` places the two halves of each orbit behind and in front of the render. Adjust its contact shadows if changing the camera.

## Search visibility

After a production build, run `node tests/seo.mjs` to validate the generated HTML, robots file and sitemap. Vercel preview builds use noindex. When changing domains, update SITE_URL, redirect the previous domain and verify the new origin in Google Search Console. For HTML tag verification, set GOOGLE_SITE_VERIFICATION to the content token, rebuild, then verify ownership and submit /sitemap.xml. No applicant information is needed.
