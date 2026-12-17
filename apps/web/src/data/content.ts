import source from './source.json';
import frameworkSource from './framework-source.json';
export type Block = { type: string; text?: string; rows?: string[][] };
export const sourceBlocks = source as Block[];
const headings = ['HERO SECTION','WELCOME SECTION',"WHAT MAKES VDK SCIENCE BRAIN GYM DIFFERENT?",'WHAT YOUR CHILD WILL GAIN','THE THREE WISDOM PILLARS','PILOT RESULTS: PROOF THAT IT WORKS','MEASURABLE PROGRESS YOU CAN SEE','AGE-SPECIFIC PROGRAMS','STRUCTURED PATHWAY TO SUCCESS','PROVEN RESULTS SYSTEM','YOUR CHILD RECEIVES MORE THAN JUST CLASSES','WHAT PARENTS SAY','TAKE THE FIRST STEP','WHY CHOOSE VDK SCIENCE BRAIN GYM?','FREQUENTLY ASKED QUESTIONS','ABOUT VDK SCIENCE BRAIN GYM','FINAL CALL TO ACTION'];
export function section(title: string): Block[] {
  const start = sourceBlocks.findIndex(b => b.text === title);
  if (start < 0) return [];
  let end = start + 1;
  while (end < sourceBlocks.length && !headings.includes(sourceBlocks[end].text || '')) end++;
  return sourceBlocks.slice(start + 1, end);
}
/** The Word document prefixes many lines with emoji (📈 ✅ 🎁 …). Strip them for display; the source archive keeps them verbatim. */
const leadingEmoji = /^[\p{Extended_Pictographic}️‍\s]+/u;
export const plain = (text = '') => text.replace(leadingEmoji, '').trim();
/** "Title: description" source lines → { title, text }. */
const titled = (text: string) => { const clean = plain(text); const at = clean.indexOf(':'); return at < 0 ? { title: clean, text: '' } : { title: clean.slice(0, at).trim(), text: clean.slice(at + 1).trim() }; };
export function progressMetrics() {
  return (section('MEASURABLE PROGRESS YOU CAN SEE').find(b => b.rows)?.rows?.slice(1) ?? []).map(([title, shows]) => ({ title, shows }));
}
export function learningPackage() {
  return section('YOUR CHILD RECEIVES MORE THAN JUST CLASSES').filter(b => b.text?.startsWith('✅')).map(b => titled(b.text!));
}
export const programs = [
  { age: '6–8', title: 'Brain Sprouts', description: 'Building the Foundation for Lifelong Learning', skills: ['Foundation for lifelong learning habits','Joyful introduction to memory and focus games','Early academic confidence building','Enhanced curiosity and question-asking skills'] },
  { age: '9–11', title: 'Brain Explorers', description: 'Applying Skills to Academic Success', skills: ['Direct application to school subjects begins','Team competition skills development','Creative problem-solving in group projects','Strong foundation for middle school challenges'] },
  { age: '12–14', title: 'Brain Strategists', description: 'Transforming Academic Performance', skills: ['Academic performance transformation','Exam preparation systems mastery','Independent research project capability','Leadership role readiness'] },
  { age: '15–16', title: 'Brain Optimizers', description: 'Preparing for Competitive Excellence', skills: ['Career pathway clarity through skill mapping','Intensive competitive exam preparation','Research and innovation project excellence','Mentorship experience for college applications'] },
];
export const photos = {
  hero: '/images/meditation.jpg',
  learning: '/images/learning.jpg',
  nature: '/images/nature.jpg',
};

export function frameworkSection(title: string): Block[] {
  const framework = frameworkSource as unknown as Block[];
  const start = framework.findIndex(b => b.text === title);
  if (start < 0) return [];
  const heads = [
    '1. EXECUTIVE SUMMARY','2. BRAND ARCHITECTURE','3. DIVISION OVERVIEW',
    '4. THE FOUR-STREAM METHOD','5. PROGRAM 1','6. PROGRAM 2',
    '7. CERTIFICATION SYSTEM','8. TRAINER CERTIFICATION FRAMEWORK',
    '9. PARTNER CERTIFICATION FRAMEWORK','10. ASSESSMENT','11. TOOLS',
    '12. OPERATIONAL FRAMEWORK','13. MARKETING','14. PRICING',
    '15. COMPLIANCE','16. IMPLEMENTATION','17. GOVERNANCE','18. DOCUMENT CONTROL',
  ];
  let end = start + 1;
  while (end < framework.length) {
    const text = framework[end].text || '';
    if (/^[0-9]+\.[0-9A-Z]/.test(text) || heads.includes(text)) break;
    end++;
  }
  return framework.slice(start + 1, end);
}
