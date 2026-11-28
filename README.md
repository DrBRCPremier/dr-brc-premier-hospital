# Dr. BRC Premier Hospital website

This is the complete static website for GitHub Pages. The ZIP includes the ready-to-publish pages and the source files used to create them. Extract the ZIP and upload the **contents** to the publishing root of the GitHub repository, so `index.html` is directly at the top level.

## What is included

- English and Hindi pages for the hospital, health topics, therapies and leadership
- 14 therapy pages, health topic pages and the blog archive
- Hospital tour video, facade image, logo favicon and responsive layouts
- Call and WhatsApp links, 24×7 availability, map directions and Instagram
- Sitemap, robots file, structured hospital details and a custom 404 page

## Add a weekly blog post

1. Add an article to `content/blog-posts.json`, following the existing article format.
2. Add its Hindi title, introduction and sections to `hiPostContent` in `build-site.mjs`.
3. From the extracted website folder, run `node build-site.mjs` to regenerate the site pages and sitemap.
4. Upload the regenerated folder contents to the GitHub Pages publishing root and commit the changes.

Keep articles original, useful to patients and checked by a qualified healthcare professional. Avoid promising treatment outcomes.

## Contact

Call: +91 98102 85906  
WhatsApp: https://wa.me/919810285906  
Address: 792P, Sector 42 Main Road, Gurugram, Haryana 122002  
Instagram: https://www.instagram.com/drbrcpremierhospital.gurugram/

<<<<<<< HEAD
This website links directly to phone and WhatsApp. It does not store appointment form submissions.
=======
The site links to WhatsApp and phone directly. It does not store appointment form submissions.

## Important: preserve the GitHub Pages custom domain

- Keep the root-level file named `CNAME` beside `index.html`.
- Its only content must be `drbrcpremier.com`.
- **Do not omit or delete `CNAME` when uploading a replacement ZIP.**
- In Settings → Pages, retain the custom domain `drbrcpremier.com` and the correct publishing source.

Uploading a ZIP that replaces the whole repository without `CNAME` removes the custom-domain association and can cause the custom domain to show GitHub Pages' 404 page.
>>>>>>> ef6eefda84b1c97ee09989cb9d1f79259e45d61a
