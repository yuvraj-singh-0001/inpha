# INPHA SEO plan and implementation status

This is a search-intent seed plan, not a keyword-volume report. Validate final wording and demand in Google Search Console/Keyword Planner after the target service areas are confirmed. Do not add the phrases below as a `meta keywords` tag; use only the relevant phrases naturally in visible page copy, headings, and descriptive links.

## Service keyword map

Local phrases use `[city]` and `[region]` placeholders. Publish them only for places INPHA genuinely serves; do not create near-duplicate city pages. Add India-specific wording only where the service is actually offered across India.

| Page | Primary topic | Secondary topics | Long-tail intent examples | Local intent examples |
| --- | --- | --- | --- | --- |
| `/school` | School support services | Teacher training for schools; school policy development; campus and learning environment setup; school workshops | teacher training workshops for schools; school policy development support; learning environment setup for schools; on-site school support and workshops; online teacher training for school staff | school support services in [city]; teacher training for schools in [city]; school workshops in [city] |
| `/student` | Student learning programs | Children’s educational programs; student development programs; creative workshops for children; school camps | educational workshops for children; creative learning activities for students; summer camp programs for children; winter camp activities for students; student programs hosted at schools | student programs in [city]; children’s learning workshops in [city]; summer camps for children in [city] |
| `/tech` | App and web development services | Digital product development; business websites; mobile apps; web applications | app and website development for businesses; custom website development for organizations; mobile app development for a growing business; web portal development for schools | app development services in [city]; website development company in [city]; web application developers in [city] |
| `/appweb` | Website and app development | Business website design; responsive web development; mobile app development; portals and dashboards | responsive business website development; custom website and mobile app development; web portal design for organizations; landing page development for a new service | website development services in [city]; mobile app development in [city]; web design company in [city] |
| `/creative` | Graphic, logo and video design | Logo design; graphic design; promotional video; event video; social media creatives | logo and visual identity design for a business; promotional video editing for an organization; social media graphics and campaign design; event highlight video editing | graphic design services in [city]; logo designer in [city]; promotional video editing in [city] |
| `/social` | Social media management | Social media marketing; content planning; page management; social campaigns | social media content planning and page management; social media campaigns for schools; social media post design for a business; Instagram content and reels planning | social media management in [city]; social media marketing services in [city]; social media manager for schools in [city] |

Treat “affordable”, “best”, “near me”, guaranteed outcomes, and specific location phrases as claims or intent modifiers that need evidence and real service coverage before using them. Avoid repeating keyword variants unnaturally.

## On-page template for every indexable service page

- One unique title and meta description that accurately match that page.
- One visible H1 describing the service; logical H2/H3 subheadings.
- A useful explanation of who the service is for, what INPHA delivers, how the work proceeds, and how to enquire.
- Real examples, experience, credentials, testimonials, prices, locations, and outcomes only after they are verified.
- Descriptive links to relevant INPHA pages, plus descriptive image alt text for real images.
- Canonical URL, Open Graph/Twitter metadata, and breadcrumb navigation/schema.
- Structured data only for true, visible business facts; never fabricate reviews, address, service area, or results.

## Technical checklist

| Task | Status |
| --- | --- |
| Google Search Console integration | Verification token can be supplied as `GOOGLE_SITE_VERIFICATION`; property ownership still needs to be completed in Search Console. |
| GA4 integration | Code is gated by `NEXT_PUBLIC_GA_ID`; a real measurement ID and any needed consent configuration are still required. |
| XML sitemap | Implemented at `/sitemap.xml`; includes the home, core service, about, and contact routes. |
| robots.txt | Implemented at `/robots.txt`; allows crawling and references the sitemap. |
| Canonical URLs | Implemented per route using `NEXT_PUBLIC_SITE_URL` (defaults to `https://inpha.in`). |
| HTTPS / SSL | Must be enabled and verified at the domain/hosting provider. |
| WWW to non-WWW redirect | Permanent host redirect configured for `www.inpha.in`; hosting DNS and certificate must also support both hosts. |
| SEO-friendly service URLs | Core service routes are generated for school, student, tech, app/web, creative, and social pages. |
| 404 page | Implemented. |
| Other 301 redirects | Add only when a real old URL list is available. |
| Broken internal links | Service destinations now exist in the app; verify after deployment with a link crawl. |
| Core Web Vitals | Must be measured on deployed real-user data in Search Console/PageSpeed Insights; a local build cannot prove field performance. |
| Mobile responsiveness | Responsive Tailwind layouts are present; verify on real device sizes before launch. |
| Loading speed | Production CSS is Tailwind-generated; runtime, image, font and field speed still need deployed measurement. |
| Image compression / WebP | Add after approved real photography/assets are supplied; current hero uses a visual placeholder. |
| Structured data | Organization and BreadcrumbList JSON-LD implemented. LocalBusiness schema awaits verified address/business details. |
| Breadcrumb navigation | Visible breadcrumb and BreadcrumbList schema implemented on detail pages. |
| Duplicate content | Canonicals implemented. Similarity/canonical selection still needs a crawl of the deployed site. Thin placeholder pages are marked `noindex`. |
| Google indexing verification | Pending Search Console property verification and post-deployment URL inspection. |

## Keyword research and content workflow

1. Confirm target customer, service area, and language for each service.
2. Use Search Console query data and Keyword Planner to validate phrases and demand; this document does not claim monthly search volumes.
3. Choose one main search intent per page and map related questions to that same page or a genuinely useful article.
4. Write original, accurate service copy before trying to expand keyword coverage.
5. Publish blog articles only when there is practical expertise, examples, or first-hand answers to add. The current blog listing stays `noindex` until real articles exist.
6. Earn relevant editorial links through useful work, case studies, partners, and professional associations; avoid paid link schemes and bulk directory spam.
7. Review Search Console impressions, clicks, CTR, indexing, and Core Web Vitals monthly; update pages based on actual queries and user needs.

## Details needed to finish account- or business-dependent tasks

- Verified canonical domain and hosting/DNS access (confirm `inpha.in` and `www.inpha.in`).
- Google Search Console property verification token and access.
- GA4 measurement ID and decision on consent requirements.
- Actual service cities/regions and whether services are online, on-site, or both in each area.
- Verified business address, public phone, WhatsApp number, and approved photos/assets.
- Approved client examples, credentials, case studies, testimonials, and outcome figures.
- Legacy URL list for any additional 301 redirects.
