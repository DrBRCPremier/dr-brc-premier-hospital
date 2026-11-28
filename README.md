# Dr. BRC Premier Hospital

Static, bilingual-in-page website for Dr. BRC Premier Hospital, Gurugram. It is built with HTML, CSS and JavaScript for GitHub Pages and needs no server or build dependency beyond Node.js.

## Deploy to GitHub Pages

Publish the **contents of this directory** from the repository root. `index.html` and `CNAME` must sit at the publishing root. The CNAME content is exactly `drbrcpremier.com`. Keep the generated `404.html`, `robots.txt`, `sitemap.xml`, `site.webmanifest`, favicon files, assets and page directories beside it.

The website is deployed as static HTML, CSS and JavaScript from this directory. The `fresh-site/` folder is an earlier working copy; publish the root of this directory.

## Included

- Home, about, founder and chairperson, contact and privacy pages
- Individual pages for all 14 therapies and seven health topics
- Journal archive and three original patient guides
- Previous Hindi URLs preserved as `noindex` redirects; English pages include concise Hindi patient guidance
- Phone, WhatsApp, directions, map, responsive menu, topic carousel, journal search and category filters
- Validated appointment enquiry that opens an editable WhatsApp draft; it does not store submissions
- Page titles, descriptions, canonicals, MedicalClinic and Article structured data, sitemap and robots file
- Supplied hospital logo and photography, favicon sizes, Google Ads base tag and interaction events

## Writing and publishing blog articles

Open `/admin/` on the published site or `admin/index.html` in a local preview. The editor creates a search-ready static article page, adds it to the journal archive and updates the sitemap in one Git commit. Articles are crawlable HTML pages, not browser-only drafts.

To publish, provide the site repository in `account/repository` form, the branch GitHub Pages publishes from, and a GitHub fine-grained personal access token limited to that repository with **Contents: read and write** permission. The token is held only in the open page and is not saved. Publishing requires the branch to allow the resulting commit; protected branches may need an owner-approved publishing branch or GitHub Actions deployment setup.

Article text is entered as paragraphs separated by a blank line. Start section headings with `##` or `###`, and list items with `-`. Use a hospital-owned image path under `/assets/` or an HTTPS image URL and provide its description. Review all health and treatment information with the qualified clinical team before publishing.

## Owner review before launch

- Confirm the hospital address, 24×7 availability, phone and Google Maps destination.
- Confirm the “1st & only Dr. BRC Premier Hospital” wording before publication.
- Have the clinical team review therapy and condition content, especially procedure details, precautions and suitability.
- Confirm the Google Ads account and any conversion actions in Google Ads.
- Configure the appointment form destination if enquiries should be submitted to a backend. The current form intentionally opens an editable WhatsApp draft and does not store patient information.
- Confirm the GitHub Pages publishing branch and test the blog editor with a restricted token.

The [content inventory](docs/content-inventory.csv) records existing and expanded pages with verification notes. Search positions and traffic outcomes depend on search engines and cannot be guaranteed.
<<<<<<< HEAD

Existing legacy URLs are recorded in [legacy-url-migration.csv](docs/legacy-url-migration.csv). Routes with a direct equivalent now redirect immediately to the current page; unique legacy therapy, disease and article pages remain available and are retained in the sitemap.
=======
>>>>>>> 44ce60ba578f477f78e6065875b0a6be9109e78d
