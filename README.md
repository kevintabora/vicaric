# Vicaric

Business transition and execution consulting for Philippine and international organizations. Next.js App Router, JavaScript, React, Tailwind CSS, Lucide, locally bundled Manrope and Inter. The marketing routes are prerendered. Contact runs on Node.

## Development

Use Node 24 and npm. Run `npm ci`, copy .env.example to .env.local and set CONTACT_TEST=true. Run `npm run dev` and open http://localhost:3000. Use the same hostname as the dev server. Never put private keys in NEXT_PUBLIC variables. Restart after changing settings.

Run `npm run lint`, `npm run build` and `npm start` to check production. For browser checks use Chrome and `npm run dev -- -p 3117` with CONTACT_TEST=true, then `node qa.mjs`. This visits the sitemap and missing page, measures six viewport widths, writes two screenshots and tests form states with simulated responses. Use only test data. Review console output for failures.

## Deployment and delivery

Import a private Git repository into Vercel with the Next.js preset and Node 24. Keep the original confidential deck outside deployment and Git. Set SITE_URL to the exact canonical origin without a trailing slash. Use the generated Vercel URL for previews. Configure vicaric.work in Domains, apply the records Vercel provides, verify TLS and redirect any alternate hostname to the canonical domain. Rebuild after changes. Leave INDEX_SITE false pending the launch checklist. Protect previews with deployment access controls.

Verify the sending domain in Resend. Set RESEND_API_KEY in server secrets, CONTACT_FROM_EMAIL to a verified sender and CONTACT_TO_EMAIL to the receiving mailbox, including a Google Workspace mailbox if desired. PUBLIC_EMAIL and PUBLIC_PHONE are separate optional display fields. Do not publish unconfirmed details. Disable CONTACT_TEST for real tests. A development dry run validates without delivery. Missing configuration yields 503. A Resend message ID confirms provider acceptance. Verify receipt and Reply-To separately.

The endpoint accepts same-origin JSON, validates consent and fields, limits messages to 4000 characters, rejects honeypot submissions and uses a provider idempotency key for identical messages. Its five-request minute limit is per warm instance and IP on Vercel. Other hosts share one counter. Configure a shared edge rate limit for /api/contact before launch. Review provider logs and mailbox retention. No analytics added.

## Editing

- Edit content/site.json for page copy, service panels, team and articles. Edit content/form.json for form text and interests. Shared layouts are in app/layout.jsx and components. Navigation, social links and image descriptions live in config/site.js. Update SEO in content/routes.js.
- Add an article to articles with a unique /insights/slug URL, label, title, text array, body array of heading or paragraph objects and CTA. Check its destination in Reading in components/Site.jsx. Routes, index and sitemap follow the list on rebuild.
- The supplied founder is the only visible profile. Add a photo field such as /images/approved.webp to a team entry after saving the approved portrait under public/images. TEAM_PREVIEW=true reveals unpublished entries in development only. Replace proposed names and biographies before setting published to true.
- Replace the temporary text wordmark in components/Header.jsx and app/layout.jsx, the .logo rule and color variables in app/style.css, and app/icon.svg. The founder initials stand in for a portrait.
- TasteSkill was unavailable. The supplied editorial design requirements guided the typography, grid and photography.

## Image provenance

Both WebPs are replaceable illustrative scenes generated with OpenAI’s built-in image tool for this project. No stock license or claim of real staff likeness is attached. Confirm usage approval or substitute cleared originals before publication. Font licenses ship in the corresponding @fontsource-variable packages.

Prompts used for the local images

- public/images/atrium.webp — Square editorial architectural photograph for premium consulting website, full bleed, no typography. Candid wide shot of two small but distinct Filipino business executives walking away from camera in conversation across sunlit modern minimalist double-height Manila office atrium, woman wearing ivory blouse and tailored dark wide trousers carrying slim leather folder, man in dark charcoal suit. They are centered slightly right in lower middle. Monumental warm limestone pillars, huge grid of dark bronze floor to ceiling windows on right overlooking lush tropical trees and distant hazy Makati skyscrapers. Striking long diagonal afternoon shadows and reflections on polished warm stone floor, dark shadowed left wall. Kinfolk magazine architectural photography, natural film texture, warm cream and muted olive palette. Very realistic, thoughtful cinematic composition.
- public/images/discussion.webp — Wide landscape cinematic editorial documentary photo. Side view of a thoughtful Filipino woman with short dark hair in cream jacket listening intently to a colleague across a table in a sunlit Manila modern office, out of focus shoulder in foreground right. Olive trees through window, walnut paneling, warm limestone, natural film tones, real skin texture, quiet intimate corporate photography, architectural framing. No text.
