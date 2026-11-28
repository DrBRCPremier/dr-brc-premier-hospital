# Dr. BRC Premier Hospital website

A responsive static website for Dr. BRC Premier Hospital in Gurugram. It uses HTML, CSS and a small JavaScript file, so it does not need a theme, CMS plugin or application server.

## Publish with GitHub Pages

1. Extract the ZIP.
2. Upload the extracted **contents** to the root of the GitHub repository connected to `drbrcpremier.com`, replacing the previous website files.
3. Keep `index.html`, `404.html`, `styles.css`, `script.js`, `robots.txt`, `sitemap.xml`, `site.webmanifest`, all site folders, and the `CNAME` file at the repository root.
4. **Do not delete or omit `CNAME`.** Its filename must be uppercase and its only contents must be `drbrcpremier.com`. It must sit beside `index.html`, not inside a subfolder. Include it in every ZIP you upload to replace the repository contents.
5. In GitHub repository Settings → Pages, keep the publishing source on `main` and `/ (root)` (if using branch publishing) and keep the Custom domain field set to `drbrcpremier.com`.

## Contact features

- Call links use `+91 98102 85906`.
- WhatsApp buttons open a prefilled enquiry to `+91 98102 85906`.
- The desktop WhatsApp widget opens on click; mobile visitors get a fixed Call and WhatsApp bar.
- A lazy-loaded Google Maps embed uses the Sector 42 address. The directions link opens the Google Maps listing supplied by the hospital.
- Instagram links to `@drbrcpremierhospital.gurugram`.

## Website sections

- English homepage: `index.html`
- Hindi homepage: `hi/index.html`
- Health concerns: `conditions/` and `hi/conditions/`
- Therapy overview placeholders: `therapies/` and `hi/therapies/`
- Dr. BRC and Chairperson profiles: `about/`, `leadership/`, `hi/about/` and `hi/chairperson/`
- Blog: `blog/` and `hi/blog/`
- Responsive design: `styles.css`
- Mobile navigation, WhatsApp widget and footer year: `script.js`
- Page generator, sitemap and robots file: `build-site.mjs`

Therapy photo and information areas are placeholders for the hospital's confirmed details. The site uses the supplied Dr. BRC and Mr. Kamal Batra portraits. Add real hospital and therapy photographs when available.

## SEO

The site includes page-specific titles and descriptions, canonical URLs, English/Hindi language alternates, internal links, MedicalClinic structured data, `robots.txt` and `sitemap.xml`. After publishing, submit the sitemap in Google Search Console and keep the website's address and phone consistent with the Google Business Profile. Search ranking is not guaranteed by on-site changes alone; add original, clinically reviewed information as it becomes available.

The “Delhi NCR’s 1st Dr. BRC Hospital” statement is included at the hospital’s request. The clinical team should review health-related copy before publication. Website information does not replace medical advice.
