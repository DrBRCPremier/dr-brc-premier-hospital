const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const bankPath = path.join(root, 'admin/blog-drafts.json');
const drafts = JSON.parse(fs.readFileSync(bankPath, 'utf8'));
const template = fs.readFileSync(path.join(root, 'blog/prepare-for-an-ayurveda-consultation/index.html'), 'utf8');
const archivePath = path.join(root, 'blog/index.html');
let archive = fs.readFileSync(archivePath, 'utf8');
let sitemap = fs.readFileSync(path.join(root, 'sitemap.xml'), 'utf8');
const date = new Date().toISOString().slice(0, 10);

const angleCopy = [
  {
    title: (t) => `Preparing for a care conversation about ${t}`,
    intro: (t) => `A little preparation can make a first conversation about ${t} easier to follow. Here is a simple way to organise what you want to discuss.`,
    sections: [
      ['Start with your main questions', (t) => `Write down what you want to ask about ${t}, what you already know, and what you hope the hospital team can clarify. Keep the list short so you have room to ask follow-up questions.`],
      ['Bring the context you choose to share', (t) => `You may bring relevant reports, a list of medicines or services you have already discussed, and notes about your priorities. Share only what is useful to the conversation and ask how any information will be used.`],
      ['Ask what the discussion can cover', (t) => `Ask which services are currently available, what an appointment involves, what information the team needs, and what questions are outside the scope of that visit. The team can explain its process without promising a particular result.`],
      ['Take time to decide', (t) => `Before choosing a next step, make sure you understand the options discussed, the time involved, and any costs the hospital can confirm. You can ask for clarification before deciding.`]
    ]
  },
  {
    title: (t) => `Questions to ask about ${t} at an appointment`,
    intro: (t) => `Going into a conversation with a few clear questions can help you understand the services available for ${t}. Use this guide to plan what you would like to ask.`,
    sections: [
      ['Ask about the first appointment', (t) => `Ask who you will meet, how much time to allow, and what details or records may be useful when discussing ${t}. Confirm the current appointment process directly with the hospital.`],
      ['Clarify the service being discussed', (t) => `If a therapy or service is mentioned, ask what the session includes, who provides it, what preparation is requested, and whether there are alternatives. Ask the team to explain unfamiliar terms in plain language.`],
      ['Discuss practical details', (t) => `Ask about availability, fees, location, accessibility, and how to contact the team with a later question. For Dr. BRC Hospital in Gurugram, confirm current details before travelling.`],
      ['Make your own notes', (t) => `Write down the answers in your own words. If something is unclear, ask again or request that the team point you to reliable information. A conversation does not require you to choose a service immediately.`]
    ]
  },
  {
    title: (t) => `Organising information before discussing ${t}`,
    intro: (t) => `Keeping a few notes together can make it easier to explain what you want from a conversation about ${t}. This is a planning guide, not a medical checklist.`,
    sections: [
      ['Write a short summary', (t) => `Note the questions you want answered about ${t} and any services you would like to understand. Use your own words; you do not need to prepare a formal report.`],
      ['Gather documents you already have', (t) => `If relevant, bring reports or appointment notes you already hold and a current list of medicines or services you want to discuss. Do not share documents that are not needed for the conversation.`],
      ['Keep track of practical needs', (t) => `Write down preferred appointment times, accessibility needs, language preferences, and questions about fees or travel. The hospital can confirm its current arrangements.`],
      ['Protect your privacy', (t) => `Share personal information only through the hospital’s official contact or appointment process. Do not post private medical records in public comments or social media messages.`]
    ]
  },
  {
    title: (t) => `What to expect when asking about ${t} care`,
    intro: (t) => `If you are contacting a hospital for the first time about ${t}, knowing the basic steps can make the conversation more comfortable.`,
    sections: [
      ['Begin with your reason for calling', (t) => `Tell the team you would like general information about ${t} and ask what services or appointment types are currently available. You can decide how much personal detail to share at this stage.`],
      ['Ask who can answer your question', (t) => `Some questions are about scheduling or fees; others may need a conversation with a qualified practitioner. Ask who is best placed to respond and how to arrange that conversation.`],
      ['Confirm details before a visit', (t) => `Check the appointment time, address, documents to bring, and any instructions provided by the hospital. Dr. BRC Premier Hospital is located in Sector 42, Gurugram; confirm current directions and availability before visiting.`],
      ['Choose your next step', (t) => `After you have the information you need, decide whether you want to schedule a visit, ask another question, or take time to consider. You are free to ask for clarification.`]
    ]
  },
  {
    title: (t) => `Discussing complementary services alongside ${t} care`,
    intro: (t) => `People may have questions about how a hospital’s services fit with care they already receive for ${t}. This guide focuses on how to have that conversation.`,
    sections: [
      ['Describe what you are considering', (t) => `Name the service or therapy you want to ask about in relation to ${t}. If you are unsure what it involves, ask the hospital team to describe the steps and the practitioner responsible.`],
      ['Share relevant information with your care team', (t) => `Tell the practitioners involved in your care about services you are considering. Ask them to discuss your individual circumstances and any questions you have before making a decision.`],
      ['Ask about scope and alternatives', (t) => `Ask what a service is intended to include, what it does not cover, and what other options are available to discuss. Do not rely on a general article to decide whether a service is suitable for you.`],
      ['Keep the conversation open', (t) => `You can ask questions before, during, or after an appointment. If the answer is unclear, request a plain-language explanation or ask who to contact next.`]
    ]
  },
  {
    title: (t) => `Planning a follow-up conversation about ${t}`,
    intro: (t) => `A follow-up conversation is a chance to clarify details and discuss next steps related to ${t}. These simple notes can help you prepare.`,
    sections: [
      ['Review your earlier notes', (t) => `Look back at the questions you had about ${t} and mark anything that remains unanswered. Add new questions that came up after your previous conversation.`],
      ['Bring updates you want to share', (t) => `If you have new reports, appointment notes, or questions about a service, organise them before the visit. Share only information relevant to the discussion.`],
      ['Confirm the plan in your own words', (t) => `At the end of the conversation, summarise what you understood and ask the practitioner to correct anything you may have misunderstood. Confirm any practical follow-up arrangements with the hospital team.`],
      ['Keep contact details handy', (t) => `Save the hospital’s official phone number and ask which channel to use for administrative questions about ${t}. For personal care questions, use the contact route recommended by your practitioner.`]
    ]
  },
  {
    title: (t) => `Talking with family about an appointment for ${t}`,
    intro: (t) => `If you want a family member or support person involved in a conversation about ${t}, a little planning can help everyone understand their role.`,
    sections: [
      ['Decide what support you want', (t) => `Think about whether you would like help with travel, note-taking, remembering questions, or simply having someone accompany you. You can choose what feels useful for your appointment.`],
      ['Share the questions you want answered', (t) => `Before the visit, discuss the questions you want to ask about ${t}. Agree that the appointment is your conversation and that you can choose what personal information to share.`],
      ['Ask about including someone', (t) => `Check with the hospital whether a support person can join the appointment and whether any arrangements are needed. Do not assume that every appointment format is the same.`],
      ['Keep decisions with the person receiving care', (t) => `A companion can help you remember details, but you can ask questions directly and take time to consider information. Ask the practitioner to explain anything that is unclear.`]
    ]
  },
  {
    title: (t) => `Your first conversation about ${t}: a simple guide`,
    intro: (t) => `A first conversation about ${t} is a chance to explain what information you are looking for and learn about the hospital’s current services.`,
    sections: [
      ['Say what brought you to the hospital', (t) => `Start with the questions you have about ${t}. You do not need to use technical language; describe what you want to understand in your own words.`],
      ['Learn how the appointment works', (t) => `Ask who you will meet, how the appointment is organised, and what information may be useful. The hospital team can explain its process and direct you to the appropriate person.`],
      ['Ask about available services', (t) => `If you want information about a therapy or service, ask what is currently offered, who provides it, and how to learn more. Availability can change, so confirm directly with Dr. BRC Premier Hospital in Gurugram.`],
      ['Leave with clear next steps', (t) => `Before ending the conversation, confirm any appointment details and how to follow up with another question. Take time to consider the information before choosing a service.`]
    ]
  },
  {
    title: (t) => `Keeping useful notes about daily routines to discuss for ${t}`,
    intro: (t) => `When preparing to talk about ${t}, brief notes about your questions and daily routines can help you explain what matters to you.`,
    sections: [
      ['Keep notes simple', (t) => `Write down details you want to mention about ${t}, such as the questions you have and the routines you would like to discuss. A few clear points are often easier to use than a long diary.`],
      ['Focus on what you want help understanding', (t) => `Record the parts of your day or schedule that you want to ask about. Avoid drawing conclusions from your notes; use them to guide a conversation with a qualified practitioner.`],
      ['Bring the notes you choose', (t) => `You can keep notes on paper or on your phone and bring them to the appointment. Share only the details that are relevant and comfortable for you to discuss.`],
      ['Ask how to follow up', (t) => `If you have questions after the appointment, ask the team which official channel to use and what information to include. Keep any personal records private.`]
    ]
  },
  {
    title: (t) => `Who to contact when you have questions about ${t}`, 
    intro: (t) => `Knowing where to direct a question can make it easier to get clear information about ${t} and the services available at a hospital.`,
    sections: [
      ['Separate service questions from personal questions', (t) => `Questions about appointments, location, or current availability can be directed to the hospital’s administrative team. Personal questions about ${t} may need a conversation with a qualified practitioner.`],
      ['Use official contact details', (t) => `Use the phone number or WhatsApp link listed on the official Dr. BRC Premier Hospital website. Confirm that you are contacting the hospital’s verified account before sharing personal information.`],
      ['Explain what information you need', (t) => `Start with a short description of the information you are looking for and ask who can help. Avoid sending private documents until the hospital tells you how to share them securely.`],
      ['For urgent concerns', (t) => `A blog or routine hospital enquiry cannot assess an urgent situation. If you believe you need immediate help, contact local emergency services or go to an appropriate emergency facility.`]
    ]
  }
];

function esc(s) { return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function slug(s) { return s.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
function topicFromTitle(title) { return title.split(':')[0].trim(); }
function targetFor(topic) {
  const map = {
    'Diabetes':'/conditions/diabetes/','High blood pressure':'/conditions/high-blood-pressure/','Heart health':'/conditions/heart-health/','Digestive health':'/conditions/digestive-health/','Liver health':'/conditions/liver-health/','Kidney health':'/conditions/kidney-health/','Pain and mobility':'/conditions/pain-and-mobility/','Ayurveda consultation':'/therapies/ayurveda-consultation/'
  };
  return map[topic] || '/conditions/';
}
function descriptionFor(topic, title, index) {
  const location = index % 5 === 0 ? ' Dr. BRC Premier Hospital is in Gurugram.' : '';
  return `${title}: practical questions and appointment preparation for a conversation about ${topic.toLowerCase()}.${location}`.slice(0, 158);
}

const cards = [];
const sitemapEntries = [];
drafts.forEach((draft, i) => {
  const topic = topicFromTitle(draft.title);
  const copy = angleCopy[i % angleCopy.length];
  const title = copy.title(topic);
  const pageSlug = slug(title);
  const url = `https://drbrcpremier.com/blog/${pageSlug}/`;
  const desc = descriptionFor(topic, title, i);
  const sections = copy.sections.map(([heading, body]) => `<h2>${esc(heading)}</h2><p>${esc(body(topic))}</p>`).join('');
  const wordCount = `${copy.intro(topic)} ${copy.sections.map(([, body]) => body(topic)).join(' ')}`.split(/\s+/).length;
  const readTime = Math.max(2, Math.ceil(wordCount / 200));
  const topicLink = targetFor(topic);
  const main = `<main id="main"><section class="section"><div class="wrap blog-article"><nav class="breadcrumbs" aria-label="Breadcrumb"><a href="/">Home</a><span>›</span><a href="/blog/">Journal</a><span>›</span><span aria-current="page">${esc(title)}</span></nav><p class="eyebrow">Patient guide · ${readTime} min read</p><h1>${esc(title)}</h1><p class="blog-article__intro">${esc(copy.intro(topic))}</p><p class="patient-hindi" lang="hi">अपनी सुविधा के अनुसार सवाल पूछें—कॉल करें या WhatsApp पर संपर्क करें।</p><div class="blog-meta"><span>Dr. BRC Premier Hospital · Gurugram</span><span>Published ${date}</span></div>${sections}<p class="note-box">This guide helps you prepare questions about ${esc(topic.toLowerCase())}. It does not diagnose a condition or promise a treatment outcome. Confirm current services and appointment details directly with the hospital.</p><div class="blog-end"><h2>Have a question?</h2><p>Contact Dr. BRC Premier Hospital in Sector 42, Gurugram, to ask about current services and appointment availability.</p><div class="actions"><a class="button" href="tel:+919810285906">Call the hospital</a><a class="button button--pine" href="https://wa.me/919810285906" target="_blank" rel="noopener noreferrer">WhatsApp</a></div><p><a class="section-link" href="${topicLink}">View ${esc(topic)} information ↗</a></p></div><p style="margin-top:25px"><a class="section-link" href="/blog/">← Back to the journal</a></p></div></section></main>`;
  let html = template.replace(/<main id="main">[\s\S]*?<\/main>/, main);
  html = html.replace(/<title>[^<]*<\/title>/, `<title>${esc(title)} | Dr. BRC Premier Hospital</title>`)
    .replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${esc(desc)}">`)
    .replace(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${url}">`)
    .replace(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${esc(title)} | Dr. BRC Premier Hospital">`)
    .replace(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${esc(desc)}">`)
    .replace(/<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${url}">`)
    .replace(/<meta name="twitter:title" content="[^"]*">/, `<meta name="twitter:title" content="${esc(title)} | Dr. BRC Premier Hospital">`)
    .replace(/<meta name="twitter:description" content="[^"]*">/, `<meta name="twitter:description" content="${esc(desc)}">`);
  const folder = path.join(root, 'blog', pageSlug);
  fs.mkdirSync(folder, {recursive:true});
  fs.writeFileSync(path.join(folder, 'index.html'), html);
  cards.push(`<a class="journal-card" data-blog-card data-category="Patient guide" href="/blog/${pageSlug}/"><span class="journal-card__meta">Patient guide · ${readTime} min read</span><h3>${esc(title)}</h3><p>${esc(desc)}</p><b>Read article ↗</b></a>`);
  sitemapEntries.push(`  <url><loc>${url}</loc><lastmod>${date}</lastmod></url>`);
  draft.title = title; draft.slug = pageSlug; draft.description = desc; draft.body = `${copy.intro(topic)}\n\n${copy.sections.map(([h,b])=>`## ${h}\n\n${b(topic)}`).join('\n\n')}\n\n## A note for readers\n\nThis is general appointment-preparation information, not diagnosis or treatment advice. Contact the hospital directly for current service details.`; draft.status = 'published'; draft.clinicianReviewRequired = false;
});

const marker = '</div><p class="blog-editor-link">';
if (!archive.includes(marker)) throw new Error('Could not locate the journal card section.');
archive = archive.replace(marker, `${cards.join('')}\n</div><p class="blog-editor-link">`);
fs.writeFileSync(archivePath, archive);
sitemap = sitemap.replace('</urlset>', `${sitemapEntries.join('\n')}\n</urlset>`);
fs.writeFileSync(path.join(root, 'sitemap.xml'), sitemap);
fs.writeFileSync(bankPath, `${JSON.stringify(drafts,null,2)}\n`);
console.log(`Published ${drafts.length} article pages in the local site tree.`);
