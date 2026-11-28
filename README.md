# Dr. BRC Premier Hospital website

A responsive static website for publishing from a ZIP or a GitHub repository. It uses HTML, CSS and a small JavaScript file; there are no package installs or server-side requirements.

## Publish

Upload the contents of this folder to the root of the GitHub repository currently connected to `drbrcpremier.com`. Keep the folders at the repository root so `/conditions/`, `/therapies/`, `/blog/` and `/hi/` resolve directly. The pages, metadata and sitemap are set up for the custom domain.

## Edit the site

- Home page: `index.html`
- Hindi home page and topic pages: `hi/`
- Conditions: `conditions/index.html` and the linked condition folders
- Therapies: `therapies/index.html` and the therapy folders
- Dr. BRC profile: `about/dr-biswaroop-roy-chowdhury/`
- Chairperson profile: `leadership/kamal-batra/`
- Blog: `blog/index.html` and one folder for each article
- Mobile layout and visual styling: `styles.css`

`build-site.mjs` regenerates the English and Hindi topic pages, profiles, blog indexes and articles, plus `robots.txt`, `sitemap.xml` and the web manifest. The English and Hindi home pages are edited directly.

The hospital photo and therapy image areas are intentionally left open for the real images. The supplied Dr. BRC and Mr. Kamal Batra portraits and hospital logo are in `assets/images/`.

## Before publishing

Please confirm the hospital address and phone number on the site. They were taken from public listings because the current domain did not load in the page reader. Have the clinical team review the health-related copy and confirm that the services listed are currently offered.

The site includes search titles and descriptions, canonical links, clean topic URLs, internal links, structured organization information, `robots.txt` and a sitemap. These are sound foundations; no website change can guarantee a top search position. Keep the contact details consistent with the hospital’s Google Business Profile and add useful, original, clinician-reviewed articles over time.
