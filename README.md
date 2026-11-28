# Dr. BRC Premier Hospital

Static, bilingual-in-page website for Dr. BRC Premier Hospital, Gurugram. It is built with HTML, CSS and JavaScript for GitHub Pages and needs no server or build dependency beyond Node.js.

## Deploy to GitHub Pages

Publish the **contents of this directory** from the repository root. `index.html` and `CNAME` must sit at the publishing root. The CNAME content is exactly `drbrcpremier.com`. Keep the generated `404.html`, `robots.txt`, `sitemap.xml`, `site.webmanifest`, favicon files, assets and page directories beside it.

To rebuild after edits, run `node build-site.mjs` from this directory. The generated static pages are written here. Source inputs are in `build-site.mjs`, `enhance-site.mjs`, `src/` and `content/`.

## Included

- Home, about, founder and chairperson, contact and privacy pages
- Individual pages for all 14 therapies and seven health topics
- Journal archive and three original patient guides
- Previous Hindi URLs preserved as `noindex` redirects; English pages include concise Hindi patient guidance
- Phone, WhatsApp, directions, map, responsive menu, topic carousel, journal search and category filters
- Validated appointment enquiry that opens an editable WhatsApp draft; it does not store submissions
- Page titles, descriptions, canonicals, MedicalClinic and Article structured data, sitemap and robots file
- Supplied hospital logo and photography, favicon sizes, Google Ads base tag and interaction events

See [deployment and owner/clinical review notes](docs/deployment-and-review.md) and the [source content inventory](docs/content-inventory.csv) before publishing.
