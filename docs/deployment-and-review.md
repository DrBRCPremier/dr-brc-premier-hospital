# Dr. BRC Premier Hospital website

## Publish

The ready-to-publish site is the contents of this directory. Keep `index.html`, `CNAME`, `404.html`, the assets, and the route folders together at the GitHub Pages publishing root. `CNAME` must contain exactly `drbrcpremier.com`. The domain is not changed by this project.

To rebuild after editing content, run `node build-site.mjs` from this directory. It generates static HTML, the sitemap, robots file, favicon sizes, the content inventory and the compatibility redirects for older Hindi URLs. The source inputs are in `build-site.mjs`, `enhance-site.mjs`, `src/` and `content/`.

## Enquiry behavior

The appointment enquiry form validates its fields and opens an editable WhatsApp draft to +91 98102 85906. The website does not store the enquiry, and the visitor must review and press Send in WhatsApp. This keeps the site compatible with GitHub Pages. A server-side intake form requires an owner-approved submission provider and endpoint, which have not been supplied.

The Google Ads base tag (`AW-18190259916`) appears once on each generated page. The site records generic `phone_click`, `whatsapp_click` and `appointment_enquiry_started` events through `gtag`. No conversion action ID was supplied, so no Ads conversion is configured or represented as verified.

## Hospital-owner and clinical-team review still needed

- Verify address, 24×7 availability, service list, contact number, map pin, social link and current operating details before publication.
- Confirm hospital facilities, OPD/IPD/day-care scope, available practitioners, consultation hours, booking practices and patient process. Only supplied public details are represented; no extra facilities or qualifications were added.
- Supply approved leadership biographies, qualifications, role wording and any additional real staff portraits. The current profiles identify only the roles and names present in the public source.
- Have qualified clinicians review the therapy and condition pages, especially procedure descriptions, safety, contraindications, terminology, intended use and any claims. The site deliberately leaves unverified protocols unspecified.
- Supply a current, approved photograph for each therapy page. Only the official mark, hospital exterior, hospital tour and supplied leadership portraits were available in the project assets.
- Confirm the WhatsApp enquiry wording and privacy notice. If an on-site submission service is required, provide the approved vendor, endpoint, retention policy and privacy language.
- Confirm the Google Ads account has consent, privacy and regional compliance requirements configured as needed. Conversion actions remain unconfigured until verified in the account.
- Confirm vision, mission, detailed hospital philosophy, infrastructure and facility descriptions if these are to be published.
- Validate target search demand and competition with Search Console or Google Keyword Planner before treating keyword opportunities as final. The inventory labels them as research opportunities, not measured volume.

## Source review and migration

The live `robots.txt` allows crawling and points to `https://drbrcpremier.com/sitemap.xml`. The live sitemap listed 65 URLs at review time, including 14 therapy routes, seven condition routes, three journal articles, leadership, policies and parallel Hindi URLs. The published redesign retains the English route set, adds `/contact/`, and keeps old `/hi/` paths as `noindex` compatibility redirects to the corresponding English page. It removes the language switch and places short Hindi patient guidance alongside English content.

The page-by-page source summary and migration state is in `content-inventory.csv`. The website owner should check redirects, indexing and the current search-equity of the legacy Hindi paths in Search Console after launch.
