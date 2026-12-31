# RCSS SEO draft — release and validation checklist
**Do not merge to main / promote until RCSS owner approves.**
The production website stays unchanged while this branch is under review.

## Implemented
- Per-page canonical URLs on the apex domain, separate titles/descriptions/social metadata.
- Main landmark and H1 structure; visible homepage topic heading; unsupported "No.1" claim removed.
- Generated sitemap and robots route (old conflicting static files removed), 28 marketing routes.
- Eight tailored service pages with existing RCSS assets, client inquiry calls to action, breadcrumb and Service JSON-LD.
- Eight original educational guides, public recruitment page, SEO privacy notice.
- Local business address and contact details retained; structured data improved with stable @id and map / social links. Unverified coordinates and generic price range removed; confirm exact office pin and actual hours before restoring geo/openingHoursSpecification.
- Homepage responsive art-direction images preserve desktop/mobile variants and avoid duplicate device-specific sliders. Existing APK bytes unchanged; X-Robots-Tag noindex added to download route. Includes iPhone/iPad redirect to the RCSS web app and a client-side iPad desktop-mode fallback. Run node scripts/check-guard-download.mjs before release.
- Optional GA4 analytics; successful form events, WhatsApp/call and guard-app download clicks; no form values sent; opt-in only, production-domain only. Consent can be withdrawn.
- Public pages remain indexable; links to operations admin are nofollow. Operations portal controls must be applied separately.

## Owner/account tasks before/after approval
- Confirm service areas and hotel staffing availability; approve draft articles, privacy notice and app technology claims.
- Verify exact map coordinates, actual office hours (distinct from guard shifts), valid licence details if authorized for publication, client names / permissions for accessible logo labels, and genuine testimonials; do not invent them.
- Set NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION and NEXT_PUBLIC_GA_MEASUREMENT_ID in Vercel production (no placeholders or secret values); existing EmailJS values must be preserved. Verify Google Search Console via HTML tag or authorized DNS ownership, submit sitemap **after** release. Disable unnecessary enhanced measurement in GA4 property; designate generate_lead as key event, verify call and WhatsApp events. 
- Update Google Business Profile category, services, hours, accurate address and photos; invite honest reviews with no incentives. Obtain authorized account access first; publish no external business/listing changes without appropriate approval.
- Verify Vercel preview build, mobile/desktop UI, forms with controlled test inquiry (not a real client lead), APK download, admin link, all 28 routes, dynamic sitemap, noindex response, rich-results and PageSpeed report. 
- After release inspect Page Indexing/CWV, real search traffic and conversions, and use actual Search Console search data to prioritize keywords. Rankings are not guaranteed.
