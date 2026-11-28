(() => {
  const form = document.querySelector('[data-editor-form]');
  const status = document.querySelector('[data-status]');
  const title = document.querySelector('#post-title');
  const slug = document.querySelector('#post-slug');
  const content = document.querySelector('#post-content');
  const preview = document.querySelector('[data-preview-dialog]');
  const frame = document.querySelector('[data-preview-frame]');
  const githubApi = 'https://api.github.com';
  let slugEdited = false;
  let tokenInMemory = '';
  const draftBank = document.querySelector('#draft-bank');

  const esc = (value) => String(value).replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const base64 = (value) => {
    const bytes = new TextEncoder().encode(value);
    let binary = '';
    for (let i = 0; i < bytes.length; i += 0x8000) binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
    return btoa(binary);
  };
  const fromBase64 = (value) => {
    const binary = atob(value.replace(/\s/g, ''));
    const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
    return new TextDecoder().decode(bytes);
  };
  const articleHtml = (raw) => {
    const lines = raw.replace(/\r/g, '').split('\n');
    const blocks = [];
    let paragraph = [];
    let list = [];
    const flushParagraph = () => { if (paragraph.length) blocks.push(`<p>${esc(paragraph.join(' '))}</p>`); paragraph = []; };
    const flushList = () => { if (list.length) blocks.push(`<ul>${list.map((item) => `<li>${esc(item)}</li>`).join('')}</ul>`); list = []; };
    for (const source of lines) {
      const line = source.trim();
      if (!line) { flushParagraph(); flushList(); continue; }
      if (line.startsWith('## ')) { flushParagraph(); flushList(); blocks.push(`<h2>${esc(line.slice(3))}</h2>`); continue; }
      if (line.startsWith('### ')) { flushParagraph(); flushList(); blocks.push(`<h3>${esc(line.slice(4))}</h3>`); continue; }
      if (line.startsWith('- ')) { flushParagraph(); list.push(line.slice(2)); continue; }
      flushList(); paragraph.push(line);
    }
    flushParagraph(); flushList();
    return blocks.join('\n');
  };
  const readForm = () => {
    const data = new FormData(form);
    const cleanSlug = String(data.get('slug')).trim().toLowerCase();
    const image = String(data.get('image') || '').trim();
    if (image && !(image.startsWith('/assets/') || /^https:\/\//i.test(image))) throw new Error('Use an image path under /assets/ or a secure HTTPS image URL.');
    if (image && !String(data.get('alt') || '').trim()) throw new Error('Add a short image description for accessibility.');
    const body = String(data.get('content') || '').trim();
    if (body.length < 120) throw new Error('Please write at least 120 characters so the article is useful to readers.');
    return {
      title: String(data.get('title')).trim(), slug: cleanSlug,
      description: String(data.get('description')).trim(), category: String(data.get('category')),
      author: String(data.get('author')).trim(), image, alt: String(data.get('alt') || '').trim(), body,
      date: (() => { const now = new Date(); return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`; })(),
      readTime: Math.max(1, Math.ceil(body.split(/\s+/).length / 200))
    };
  };
  const articlePage = (sourceHtml, post) => {
    const doc = new DOMParser().parseFromString(sourceHtml, 'text/html');
    const url = `https://drbrcpremier.com/blog/${post.slug}/`;
    doc.title = `${post.title} | Dr. BRC Premier Hospital`;
    const setMeta = (selector, attr, value) => { let el = doc.head.querySelector(selector); if (!el) { el = doc.createElement('meta'); doc.head.append(el); } el.setAttribute(attr, value); };
    setMeta('meta[name="description"]', 'content', post.description);
    setMeta('meta[property="og:title"]', 'content', `${post.title} | Dr. BRC Premier Hospital`);
    setMeta('meta[property="og:description"]', 'content', post.description);
    setMeta('meta[property="og:url"]', 'content', url);
    let canonical = doc.head.querySelector('link[rel="canonical"]');
    if (!canonical) { canonical = doc.createElement('link'); canonical.rel = 'canonical'; doc.head.append(canonical); }
    canonical.href = url;
    const main = doc.querySelector('main');
    const imageBlock = post.image ? `<figure class="article-image"><img src="${esc(post.image)}" alt="${esc(post.alt)}" loading="lazy"><figcaption>${esc(post.alt)}</figcaption></figure>` : '';
    main.innerHTML = `<section class="page-hero"><div class="wrap"><nav class="breadcrumbs" aria-label="Breadcrumb"><a href="/">Home</a><span>›</span><a href="/blog/">Journal</a><span>›</span><span aria-current="page">${esc(post.title)}</span></nav><p class="eyebrow">${esc(post.category)} · ${post.readTime} min read</p><h1>${esc(post.title)}</h1><p class="lead">${esc(post.description)}</p><p class="article-meta">By ${esc(post.author)} · <time datetime="${post.date}">${new Date(`${post.date}T12:00:00`).toLocaleDateString('en-IN',{day:'numeric',month:'long',year:'numeric'})}</time></p></div></section><section class="section section--white"><article class="wrap article-content">${imageBlock}${articleHtml(post.body)}<aside class="note-box"><strong>A note for readers:</strong> This article is general information and does not replace advice from a qualified healthcare professional. Individual care decisions require personal assessment.</aside><p><a class="section-link" href="/blog/">← Back to the health journal</a></p></article></section>`;
    const oldSchema = doc.head.querySelector('script[type="application/ld+json"]');
    if (oldSchema) oldSchema.remove();
    const schema = doc.createElement('script'); schema.type = 'application/ld+json';
    schema.textContent = JSON.stringify({'@context':'https://schema.org','@type':'Article',headline:post.title,description:post.description,datePublished:post.date,dateModified:post.date,author:{'@type':'Organization',name:post.author},publisher:{'@type':'Organization',name:'Dr. BRC Premier Hospital'},mainEntityOfPage:url,image:post.image ? new URL(post.image,location.origin).href : undefined});
    doc.head.append(schema);
    return `<!doctype html>\n${doc.documentElement.outerHTML}`;
  };
  const previewArticle = (post) => {
    const css = [...document.styleSheets].map((sheet) => sheet.href).filter(Boolean).map((href) => `<link rel="stylesheet" href="${esc(href)}">`).join('');
    const imageBlock = post.image ? `<figure><img style="width:100%;height:auto" src="${esc(post.image)}" alt="${esc(post.alt)}"></figure>` : '';
    frame.srcdoc = `<!doctype html><html lang="en-IN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">${css}</head><body><main><section class="page-hero"><div class="wrap"><p class="eyebrow">${esc(post.category)} · ${post.readTime} min read</p><h1>${esc(post.title)}</h1><p class="lead">${esc(post.description)}</p><p>By ${esc(post.author)} · ${post.date}</p></div></section><section class="section"><article class="wrap article-content">${imageBlock}${articleHtml(post.body)}</article></section></main></body></html>`;
    preview.showModal();
  };
  const api = async (path, token, options = {}) => {
    const response = await fetch(`${githubApi}${path}`, { ...options, headers: {Accept:'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28',Authorization:`Bearer ${token}`,...(options.body ? {'Content-Type':'application/json'} : {}),...(options.headers || {})} });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(payload.message || `GitHub returned ${response.status}.`);
    return payload;
  };
  const json = (data) => JSON.stringify(data);
  const publish = async (post, repo, branch, token) => {
    const [owner, name] = repo.split('/');
    if (!owner || !name || repo.split('/').length !== 2) throw new Error('Enter the repository as account/repository.');
    const encodedBranch = encodeURIComponent(branch);
    const ref = await api(`/repos/${owner}/${name}/git/ref/heads/${encodedBranch}`, token);
    const head = await api(`/repos/${owner}/${name}/git/commits/${ref.object.sha}`, token);
    const tree = await api(`/repos/${owner}/${name}/git/trees/${head.tree.sha}?recursive=1`, token);
    const files = new Map(tree.tree.map((entry) => [entry.path, entry]));
    const articlePath = `blog/${post.slug}/index.html`;
    if (files.has(articlePath)) throw new Error(`A page already exists at /blog/${post.slug}/. Choose a different page address.`);
    const blogFile = files.get('blog/index.html');
    const sitemapFile = files.get('sitemap.xml');
    if (!blogFile || !sitemapFile) throw new Error('Could not find blog/index.html and sitemap.xml on this branch. Check the repository and publishing branch.');
    const [blogBlob, sitemapBlob] = await Promise.all([
      api(`/repos/${owner}/${name}/git/blobs/${blogFile.sha}`, token),
      api(`/repos/${owner}/${name}/git/blobs/${sitemapFile.sha}`, token)
    ]);
    const blogDoc = new DOMParser().parseFromString(fromBase64(blogBlob.content), 'text/html');
    const grid = blogDoc.querySelector('.blog-grid');
    if (!grid) throw new Error('The journal listing layout was not found, so the article has not been published.');
    const card = blogDoc.createElement('a'); card.className = 'journal-card'; card.dataset.blogCard = ''; card.dataset.category = post.category; card.href = `/blog/${post.slug}/`;
    const meta = blogDoc.createElement('span'); meta.className = 'journal-card__meta'; meta.textContent = `${post.category} · ${post.readTime} min read · ${new Date(`${post.date}T12:00:00`).toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'})}`;
    const heading = blogDoc.createElement('h3'); heading.textContent = post.title;
    const desc = blogDoc.createElement('p'); desc.textContent = post.description;
    const linkText = blogDoc.createElement('b'); linkText.textContent = 'Read article ↗';
    card.append(meta, heading, desc, linkText); grid.prepend(card);
    const updatedBlog = `<!doctype html>\n${blogDoc.documentElement.outerHTML}`;
    const articleSource = await fetch('/blog/').then((response) => { if (!response.ok) throw new Error('Could not load the site article template.'); return response.text(); });
    const newArticle = articlePage(articleSource, post);
    let sitemap = fromBase64(sitemapBlob.content);
    const entry = `  <url><loc>https://drbrcpremier.com/blog/${post.slug}/</loc><lastmod>${post.date}</lastmod></url>\n`;
    if (!sitemap.includes('</urlset>')) throw new Error('The sitemap format was not recognised.');
    sitemap = sitemap.replace('</urlset>', `${entry}</urlset>`);
    const baseTree = head.tree.sha;
    const newFiles = await Promise.all([newArticle, updatedBlog, sitemap].map(async (content) => api(`/repos/${owner}/${name}/git/blobs`, token, {method:'POST',body:json({content:base64(content),encoding:'base64'})})));
    const nextTree = await api(`/repos/${owner}/${name}/git/trees`, token, {method:'POST',body:json({base_tree:baseTree,tree:[
      {path:articlePath,mode:'100644',type:'blob',sha:newFiles[0].sha},
      {path:'blog/index.html',mode:'100644',type:'blob',sha:newFiles[1].sha},
      {path:'sitemap.xml',mode:'100644',type:'blob',sha:newFiles[2].sha}
    ]})});
    const commit = await api(`/repos/${owner}/${name}/git/commits`, token, {method:'POST',body:json({message:`Publish journal article: ${post.title}`,tree:nextTree.sha,parents:[ref.object.sha]})});
    await api(`/repos/${owner}/${name}/git/refs/heads/${encodedBranch}`, token, {method:'PATCH',body:json({sha:commit.sha,force:false})});
    return `https://drbrcpremier.com/blog/${post.slug}/`;
  };

  title.addEventListener('input', () => {
    if (slugEdited) return;
    slug.value = title.value.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 80);
  });
  slug.addEventListener('input', () => { slugEdited = true; slug.value = slug.value.toLowerCase().replace(/[^a-z0-9-]/g, '').replace(/--+/g, '-'); });
  if (draftBank) {
    fetch('/admin/blog-drafts.json').then((response) => {
      if (!response.ok) throw new Error('Draft bank unavailable');
      return response.json();
    }).then((drafts) => {
      drafts.forEach((draft, index) => {
        const option = document.createElement('option');
        option.value = String(index);
        option.textContent = `${String(index + 1).padStart(3, '0')} · ${draft.title}`;
        draftBank.append(option);
      });
    }).catch(() => { draftBank.options[0].textContent = 'Draft bank could not be loaded'; });
    draftBank.addEventListener('change', async () => {
      if (!draftBank.value) return;
      try {
        const response = await fetch('/admin/blog-drafts.json');
        const drafts = await response.json();
        const draft = drafts[Number(draftBank.value)];
        title.value = draft.title;
        title.dispatchEvent(new Event('input', {bubbles:true}));
        slug.value = draft.slug;
        slugEdited = true;
        form.elements.description.value = draft.description;
        form.elements.category.value = draft.category;
        form.elements.author.value = draft.author;
        content.value = draft.body;
        form.elements.reviewed.checked = false;
        status.textContent = 'Draft loaded. Review and personalize it; clinician approval is required before publication.';
        title.focus();
      } catch { status.textContent = 'Could not load this draft. Please reload and try again.'; }
    });
  }
  document.querySelector('[data-preview]').addEventListener('click', () => {
    try { previewArticle(readForm()); status.textContent = ''; }
    catch (error) { status.textContent = error.message; }
  });
  document.querySelector('[data-preview-close]').addEventListener('click', () => preview.close());
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    let post;
    try { post = readForm(); } catch (error) { status.textContent = error.message; return; }
    const repo = document.querySelector('#repo').value.trim();
    const branch = document.querySelector('#branch').value.trim();
    tokenInMemory = document.querySelector('#token').value.trim();
    document.querySelector('#token').value = '';
    if (!repo || !branch || !tokenInMemory) { tokenInMemory = ''; status.textContent = 'Enter the repository, branch and token to publish.'; return; }
    const submit = form.querySelector('[type="submit"]'); submit.disabled = true; status.textContent = 'Publishing the article, journal link and sitemap…';
    try {
      const url = await publish(post, repo, branch, tokenInMemory);
      status.innerHTML = `Published successfully. <a href="${esc(url)}" target="_blank" rel="noopener noreferrer">Open the article ↗</a> The hosting service may take a few minutes to update.`;
      form.reset(); document.querySelector('#post-author').value = 'Dr. BRC Premier Hospital'; slugEdited = false;
    } catch (error) { status.textContent = `Not published: ${error.message}`; }
    finally { tokenInMemory = ''; submit.disabled = false; }
  });
  window.addEventListener('pagehide', () => { tokenInMemory = ''; document.querySelector('#token').value = ''; });
})();
