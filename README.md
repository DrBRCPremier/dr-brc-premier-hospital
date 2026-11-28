# Dr. BRC Premier Hospital website

This is a static, responsive site prepared for GitHub Pages. Upload the **contents of this folder** to the repository publishing root so index.html is at repository root. Do not upload this folder as a nested folder.

## Add a weekly blog post

1. Open content/blog-posts.json.
2. Add one object using the structure of an existing article: slug, title, description, category, minutes, date, intro and sections.
3. Add its Hindi version in the hiPostContent object in build-site.mjs.
4. Run node build-site.mjs from the repository root after extracting the ZIP.
5. Commit and push the regenerated files from this folder to the GitHub Pages publishing branch.

The build creates English and Hindi article pages, blog archive cards and sitemap URLs. Keep each article original and have health claims checked by a qualified professional before publishing.

## Contact and map

Call: +91 98102 85906
WhatsApp: https://wa.me/919810285906
Location: 792P, Sector 42 Main Road, Gurugram, Haryana 122002
Instagram: https://www.instagram.com/drbrcpremierhospital.gurugram/

The site links to WhatsApp and phone directly. It does not store appointment form submissions.

## Important: preserve the GitHub Pages custom domain

- Keep the root-level file named `CNAME` beside `index.html`.
- Its only content must be `drbrcpremier.com`.
- **Do not omit or delete `CNAME` when uploading a replacement ZIP.**
- In Settings → Pages, retain the custom domain `drbrcpremier.com` and the correct publishing source.

Uploading a ZIP that replaces the whole repository without `CNAME` removes the custom-domain association and can cause the custom domain to show GitHub Pages' 404 page.