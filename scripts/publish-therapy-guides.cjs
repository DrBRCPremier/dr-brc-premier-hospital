const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const draftsPath = path.join(root, 'admin/blog-drafts.json');
const drafts = JSON.parse(fs.readFileSync(draftsPath, 'utf8'));
const template = fs.readFileSync(path.join(root, 'blog/prepare-for-an-ayurveda-consultation/index.html'), 'utf8');
const archivePath = path.join(root, 'blog/index.html');
let archive = fs.readFileSync(archivePath, 'utf8');
let sitemap = fs.readFileSync(path.join(root, 'sitemap.xml'), 'utf8');
const date = new Intl.DateTimeFormat('en-CA', {timeZone:'Asia/Kolkata', year:'numeric', month:'2-digit', day:'2-digit'}).format(new Date());

const therapies = [
  ['Panchakarma', '/therapies/panchakarma/'],
  ['Naturopathy', '/therapies/naturopathy/'],
  ['Yoga', '/therapies/yoga/'],
  ['Lifestyle Therapy', '/therapies/lifestyle-therapy/'],
  ['Ayurveda Consultation', '/therapies/ayurveda-consultation/'],
  ['Abhyanga', '/therapies/'],
  ['Acupressure', '/therapies/'],
  ['Agnikarma', '/therapies/agnikarma/'],
  ['Cupping Therapy', '/therapies/cupping-therapy/'],
  ['Customised Diet', '/therapies/customised-diet/'],
  ['Light or Lux Therapy', '/therapies/light-or-lux-therapy/'],
  ['Kansa Detox Therapy', '/therapies/kansa-detox-therapy/'],
  ['Hot Water Immersion', '/therapies/hot-water-immersion/'],
  ['Hydro Colon Therapy', '/therapies/hydro-colon-therapy/'],
  ['Nasya', '/therapies/'],
  ['Basti', '/therapies/'],
  ['Vamana', '/therapies/'],
  ['Takradhara', '/therapies/'],
  ['Udwartan', '/therapies/'],
  ['Shashtishali Pinda Swedana', '/therapies/'],
  ['Akshitarpan', '/therapies/'],
  ['Raktmokshana', '/therapies/'],
  ['Leech Therapy', '/therapies/'],
  ['Mud Therapy', '/therapies/'],
  ['Hydrogen Therapy', '/therapies/hydrogen-therapy/']
];

const guides = [
  {
    title: t => `Questions to ask about a ${t} appointment`,
    intro: t => `If you are exploring ${t}, begin by asking what the named service includes at this hospital. These questions can help you understand the appointment process and decide what you would like clarified before booking.`,
    sections: [
      ['Clarify what the service includes', t => `Ask the hospital team to describe what a ${t} appointment involves, who provides the service and how the visit is organised. If the explanation uses unfamiliar terms, ask for a plain-language description and note anything you would like to discuss further.`],
      ['Ask about your individual discussion', t => `Ask which practitioner can discuss whether ${t} is relevant to your circumstances. Share only the background you are comfortable discussing and mention other care or services you want the practitioner to know about.`],
      ['Understand choices and practical details', t => `Before deciding, ask about the consent process, expected time, current fees, availability and any alternatives the team can explain. You can ask what questions are not answered by a general guide and request more information.`],
      ['Take time before choosing', t => `Write down the answers in your own words and ask who to contact if a question comes up later. A first enquiry about ${t} does not require you to book; take the time you need to consider the information.`]
    ]
  },
  {
    title: t => `Preparing for a ${t} appointment`,
    intro: t => `A few simple notes can make it easier to ask clear questions about ${t}. Use this guide to plan what you want to learn and confirm the hospital’s current appointment arrangements before your visit.`,
    sections: [
      ['Confirm the appointment details', t => `Contact the hospital to confirm whether ${t} is currently available, the appointment time, where to arrive and how long to allow. Ask whether the team has shared any preparation instructions for your particular appointment.`],
      ['Make a short question list', t => `Write down what you hope to understand about ${t}, including who provides it, what a visit covers and what choices are available. Keep the list brief so you can ask follow-up questions during the conversation.`],
      ['Bring only useful information', t => `If you have reports or notes that you want to discuss, ask the team whether they would be useful to bring. You can also note any other services or ongoing care you want the practitioner to know about.`],
      ['Check practical needs in advance', t => `Ask about fees, travel, accessibility, language preferences and how to contact the team if your schedule changes. Dr. BRC Premier Hospital is in Sector 42, Gurugram; confirm the latest directions before setting out.`]
    ]
  },
  {
    title: t => `What to ask before booking ${t}`,
    intro: t => `Before arranging a visit for ${t}, make sure you understand the service, the conversation it involves and the practical details. This general guide helps you prepare questions for the hospital team.`,
    sections: [
      ['Ask what a visit covers', t => `Ask the team to explain the purpose and format of a ${t} appointment, who you will meet and what topics can be discussed. Ask whether an initial conversation is available before making a decision about a service.`],
      ['Check who can answer personal questions', t => `Administrative staff can confirm scheduling and current availability. Questions about your own circumstances should be directed to a qualified practitioner, who can explain what information they need and what the discussion can cover.`],
      ['Discuss consent and options', t => `Ask how the service is explained before any decision, how consent is handled and whether alternatives can be discussed. You can ask about possible limitations or risks with the practitioner rather than relying on broad online descriptions of ${t}.`],
      ['Confirm costs and next steps', t => `Check current fees, expected time, appointment availability and how to follow up. For Dr BRC Gurugram enquiries, use the official hospital contact details to verify arrangements before travelling.`]
    ]
  },
  {
    title: t => `A patient guide to discussing ${t}`,
    intro: t => `An appointment is a chance to ask questions and understand the service being discussed. This guide offers a simple way to prepare for a conversation about ${t} at a hospital in Gurugram.`,
    sections: [
      ['Start with what you want to know', t => `Use your own words to explain why you are enquiring about ${t} and what information would help you make sense of the service. You do not need to use technical language or arrive with a fixed decision.`],
      ['Ask for a clear explanation', t => `Ask the practitioner to describe the service, the person providing it and what a visit may involve. If a detail is uncertain or outside the scope of the conversation, ask who may be able to clarify it.`],
      ['Talk through your questions', t => `You can ask how individual circumstances are considered, what options may be discussed and whether other care should be mentioned. A qualified practitioner can respond to personal questions in context; a general article cannot do that.`],
      ['Keep a record of the discussion', t => `Before leaving, summarise what you understood about ${t}, any next steps and how to contact the hospital. The 1st & Only Dr. BRC Hospital in Gurugram can confirm current service and appointment details through its official channels.`]
    ]
  },
  {
    title: t => `Understanding the ${t} appointment process`,
    intro: t => `If you are considering ${t}, it may help to know what to ask about the appointment process. The hospital team can explain its current arrangements and direct personal questions to a practitioner.`,
    sections: [
      ['Before the appointment', t => `Ask how to arrange a ${t} discussion, what information the team may request and whether any instructions apply to your scheduled visit. Confirm the appointment time and location directly with the hospital.`],
      ['During the conversation', t => `Ask who will speak with you, how the service is described and when you can raise questions. You can ask for pauses or explanations in plain language so you have time to understand the information.`],
      ['Before agreeing to anything', t => `Ask what consent means for the service, what choices remain available and whether individual questions need a separate practitioner discussion. Take time to understand the explanation before deciding whether to proceed.`],
      ['After the discussion', t => `Write down any next steps, contact details and questions that remain open. For local information about ${t}, contact Dr. BRC Premier Hospital in Gurugram and confirm current availability and fees.`]
    ]
  },
  {
    title: t => `Planning a conversation about ${t} in Gurugram`,
    intro: t => `When looking for information about ${t} in Gurugram, start with the hospital’s official details and prepare a few questions. This guide focuses on service enquiries and appointment planning, not treatment advice.`,
    sections: [
      ['Verify local service information', t => `Check directly with the hospital whether ${t} is currently offered, how to arrange an appointment and which team member can answer your questions. Online information may not reflect the latest schedule or fees.`],
      ['Plan the questions that matter to you', t => `You might ask what the appointment includes, who provides the service, how consent is discussed and what alternatives or limitations should be understood. Keep a note of anything you would like the practitioner to explain.`],
      ['Make the visit easier to organise', t => `Confirm the location, expected duration, accessibility needs and current costs before travelling. Dr. BRC Premier Hospital is located in Sector 42, Gurugram; use the official phone or WhatsApp details for updates.`],
      ['Choose your next step', t => `Once you have clear information about ${t}, you can decide whether to schedule a discussion, ask a follow-up question or take more time. There is no need to make a decision during a first enquiry.`]
    ]
  }
];

function esc(s) { return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function slug(s) { return s.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
const cards = [];
const sitemapEntries = [];
const newDrafts = [];
for (let ti = 0; ti < therapies.length; ti++) {
  const [therapy, therapyUrl] = therapies[ti];
  for (let gi = 0; gi < guides.length; gi++) {
  const i = ti * guides.length + gi;
  const guide = guides[gi];
  const title = guide.title(therapy);
  const pageSlug = slug(title);
  if (drafts.some(d => d.slug === pageSlug) || newDrafts.some(d => d.slug === pageSlug)) throw new Error(`Duplicate slug: ${pageSlug}`);
  const url = `https://drbrcpremier.com/blog/${pageSlug}/`;
  const description = `${title}. A general patient guide to questions, appointments and current ${therapy} information at Dr. BRC Premier Hospital, Gurugram.`.slice(0, 158);
  const sections = guide.sections.map(([heading, body]) => `<h2>${esc(heading)}</h2><p>${esc(body(therapy))}</p>`).join('');
  const wordCount = `${guide.intro(therapy)} ${guide.sections.map(([, body]) => body(therapy)).join(' ')}`.split(/\s+/).length;
  const readTime = Math.max(2, Math.ceil(wordCount / 200));
  const localLine = i % 5 === 2
    ? 'If you are looking for Dr BRC Gurugram service information, contact the hospital through its official channels.'
    : 'Contact Dr. BRC Premier Hospital in Sector 42, Gurugram, to confirm current service availability, fees and appointment details.';
  const main = `<main id="main"><section class="section"><div class="wrap blog-article"><nav class="breadcrumbs" aria-label="Breadcrumb"><a href="/">Home</a><span>›</span><a href="/blog/">Journal</a><span>›</span><span aria-current="page">${esc(title)}</span></nav><p class="eyebrow">Therapy guide · ${readTime} min read</p><h1>${esc(title)}</h1><p class="blog-article__intro">${esc(guide.intro(therapy))}</p><p class="patient-hindi" lang="hi">अपनी सुविधा के अनुसार सवाल पूछें—कॉल करें या WhatsApp पर संपर्क करें।</p><div class="blog-meta"><span>Dr. BRC Premier Hospital · Gurugram</span><span>Published ${date}</span></div>${sections}<p class="note-box">This is general information to help you prepare questions about ${esc(therapy)}. It does not assess individual suitability, provide diagnosis or promise a treatment outcome. Discuss personal questions with a qualified practitioner and confirm current services with the hospital.</p><div class="blog-end"><h2>Have a question?</h2><p>${esc(localLine)}</p><div class="actions"><a class="button" href="tel:+919810285906">Call the hospital</a><a class="button button--pine" href="https://wa.me/919810285906" target="_blank" rel="noopener noreferrer">WhatsApp</a></div><p><a class="section-link" href="${therapyUrl}">View ${esc(therapy)} information ↗</a></p></div><p style="margin-top:25px"><a class="section-link" href="/blog/">← Back to the journal</a></p></div></section></main>`;
  let html = template.replace(/<main id="main">[\s\S]*?<\/main>/, main);
  html = html.replace(/<title>[^<]*<\/title>/, `<title>${esc(title)} | Dr. BRC Premier Hospital</title>`)
    .replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${esc(description)}">`)
    .replace(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${url}">`)
    .replace(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${esc(title)} | Dr. BRC Premier Hospital">`)
    .replace(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${esc(description)}">`)
    .replace(/<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${url}">`)
    .replace(/<meta name="twitter:title" content="[^"]*">/, `<meta name="twitter:title" content="${esc(title)} | Dr. BRC Premier Hospital">`)
    .replace(/<meta name="twitter:description" content="[^"]*">/, `<meta name="twitter:description" content="${esc(description)}">`);
  const folder = path.join(root, 'blog', pageSlug);
  fs.mkdirSync(folder, {recursive:true});
  fs.writeFileSync(path.join(folder, 'index.html'), html);
  cards.push(`<a class="journal-card" data-blog-card data-category="Therapy guide" href="/blog/${pageSlug}/"><span class="journal-card__meta">Therapy guide · ${readTime} min read</span><h3>${esc(title)}</h3><p>${esc(description)}</p><b>Read article ↗</b></a>`);
  sitemapEntries.push(`  <url><loc>${url}</loc><lastmod>${date}</lastmod></url>`);
  const body = `${guide.intro(therapy)}\n\n${guide.sections.map(([h,b]) => `## ${h}\n\n${b(therapy)}`).join('\n\n')}\n\n## A note for readers\n\nThis is general information to help you prepare questions about ${therapy}. It does not assess individual suitability, provide diagnosis or promise a treatment outcome. Contact the hospital for current service details.`;
  newDrafts.push({title, slug:pageSlug, description, category:'Therapy guide', author:'Dr. BRC Premier Hospital', body, status:'published', clinicianReviewRequired:false});
  }
}
const marker = '</div><p class="blog-editor-link">';
if (!archive.includes(marker)) throw new Error('Could not locate the journal card section.');
archive = archive.replace(marker, `${cards.join('')}\n</div><p class="blog-editor-link">`);
fs.writeFileSync(archivePath, archive);
sitemap = sitemap.replace('</urlset>', `${sitemapEntries.join('\n')}\n</urlset>`);
fs.writeFileSync(path.join(root, 'sitemap.xml'), sitemap);
drafts.push(...newDrafts);
fs.writeFileSync(draftsPath, `${JSON.stringify(drafts,null,2)}\n`);
console.log(`Published ${newDrafts.length} therapy guide pages locally; total draft-bank entries: ${drafts.length}.`);
