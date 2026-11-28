const fs = require('node:fs');
const path = require('node:path');

const conditions = [
  ['Diabetes', 'diabetes care'], ['High blood pressure', 'blood pressure care'],
  ['Heart health', 'heart health'], ['Digestive health', 'digestive health'],
  ['Liver health', 'liver health'], ['Kidney health', 'kidney health'],
  ['Pain and mobility', 'pain and mobility'], ['Thyroid health', 'thyroid health'],
  ['Joint health', 'joint health'], ['Healthy weight', 'weight management'],
  ['Sleep and stress', 'sleep and stress'], ['Respiratory health', 'respiratory health'],
  ['Skin health', 'skin health'], ['Women’s health', 'women’s health'],
  ['Men’s health', 'men’s health'], ['Headaches and migraine', 'headache care'],
  ['Arthritis', 'arthritis care'], ['Digestive discomfort', 'digestive discomfort'],
  ['Preventive health', 'preventive health'], ['Ayurveda consultation', 'Ayurveda consultation']
];
const angles = [
  ['Preparing for an appointment', 'appointment preparation'],
  ['Questions to ask your clinician', 'questions for your clinician'],
  ['Organising reports and medicines', 'organising health records'],
  ['Understanding an individual assessment', 'clinical assessment'],
  ['Discussing complementary therapies safely', 'complementary care safety'],
  ['Planning a follow-up conversation', 'follow-up planning'],
  ['Talking with family about care', 'family support'],
  ['What to expect from a first visit', 'first visit'],
  ['Everyday habits to discuss with your care team', 'healthy habits discussion'],
  ['When to seek urgent medical help', 'urgent care signs']
];

function slugify(s) { return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
function makeDraft(condition, focus, angle, intent, n) {
  const title = `${condition}: ${angle}`;
  const description = `A practical guide to discussing ${focus} and ${intent} with a qualified clinician at Dr. BRC Premier Hospital in Gurugram.`.slice(0, 158);
  const body = `## A useful starting point\n\nPeople looking for information about ${focus} often have different histories, symptoms, test results and care goals. This draft is designed to help readers prepare for a conversation about ${intent}; it is not a diagnosis or a treatment plan. A clinician who knows the person’s circumstances is best placed to explain what applies.\n\n## What to bring to the conversation\n\nWrite down the main concern, when it began, what has changed, and what questions matter most to you. Bring relevant reports and a current list of medicines, supplements and therapies. Include known allergies and important past conditions. Do not stop or change prescribed treatment because of information in an article. Ask the treating clinician before making a change.\n\n## Questions worth asking\n\nYou may want to ask what the assessment can and cannot establish, whether additional records are needed, which options are appropriate for your situation, and how progress or side effects would be monitored. If you are considering Ayurveda or another complementary approach, tell every member of your care team and ask how it may interact with existing treatment. Suitability varies; no therapy should be presented as a guaranteed cure.\n\n## Discussing this at Dr. BRC Premier Hospital\n\nDr. BRC Premier Hospital is in Sector 42, Gurugram. Contact the hospital to confirm current services, clinician availability, fees and whether an appointment is suitable for your concern. An enquiry does not replace an examination, emergency service or advice from your existing clinician. Share only the information requested through the hospital’s official contact channels.\n\n## When urgent help matters\n\nThis general article cannot assess an emergency. For severe, sudden or rapidly worsening symptoms, contact local emergency services or go to the nearest emergency department without waiting for a routine appointment.\n\n## Editorial review required\n\nThis is an unpublished content draft (${String(n).padStart(3, '0')}). Before publication, a qualified clinician must verify every medical statement, add authoritative references, confirm that the hospital offers any named service, and approve the final text. Update the date and author details after review.`;
  return {
    title, slug: slugify(title), description,
    category: focus.includes('therapy') || focus.includes('Ayurveda') ? 'Therapy guide' : 'Patient guide',
    author: 'Dr. BRC Premier Hospital', body, status: 'draft', clinicianReviewRequired: true
  };
}

const drafts = [];
for (const [condition, focus] of conditions) {
  for (const [angle, intent] of angles) drafts.push(makeDraft(condition, focus, angle, intent, drafts.length + 1));
}
if (drafts.length !== 200) throw new Error(`Expected 200 drafts, got ${drafts.length}`);
fs.writeFileSync(path.join(__dirname, '..', 'admin', 'blog-drafts.json'), `${JSON.stringify(drafts, null, 2)}\n`);
