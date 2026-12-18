# Vicaric launch checklist

## Implemented

- [x] Twelve public routes, custom 404, metadata, structured data, sitemap and indexing controls
- [x] Contact endpoint with development dry run and configurable Resend delivery
- [x] Responsive navigation, draft legal pages, editable profiles and publication controls
- [x] Chrome viewport and internal link checks, simulated delivery states

## Owner approval required

- [ ] Confirm legal name, brand identity, temporary wordmark, imagery and messaging.
- [ ] Approve founder biography, credentials and employer references. Supply approved founder photograph.
- [ ] Confirm any additional team profiles and official social URLs.
- [ ] Approve services, engagement framework, mission, vision and Insights articles.
- [ ] Review Privacy Notice and Website Terms with counsel. Remove draft labels in Reading only after approval and add approved effective dates.
- [ ] Resolve gaps against the [Philippine Data Privacy Act](https://privacy.gov.ph/data-privacy-act/), particularly sections 11, 12, 16 and 20. Confirm controller identity and contact channel, lawful grounds, processing methods, recipients, access and complaint process, retention periods and safeguards. Verify actual hosting, Resend and mailbox arrangements, logging, international transfers and deletion practices before revising the notice.

## Configuration and verification pending

- [ ] Confirm domain ownership, DNS, HTTPS and business email. Publish only approved contacts.
- [ ] Configure Resend, sender authentication, recipient, provider access and edge rate limiting.
- [ ] Test delivery end to end, including inbox receipt, replies and failures.
- [ ] Verify deploy contents exclude the confidential deck, private environment files and draft profiles from public output.
- [ ] Complete assistive technology, keyboard, zoom, contrast, physical mobile device, cross-browser and Lighthouse checks.
- [ ] After sign-off, set INDEX_SITE=true in production only. Redeploy and verify canonical URLs, robots, social previews and sitemap.
