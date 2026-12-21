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
  learning: '/images/learning.jpg',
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

export type Photo = { src: string; alt: string; position?: string; label?: string; caption?: string };
/*
 * Illustrative stock, free Unsplash licence. Photographers: wheel Punith Garlapati, stillness Speedy Sandy,
 * brain TSD Studio, blackboard Nikhita S, abacus Alexandr Popadin, paint Emanuel Haas, india VD Photography,
 * japan Declan Sun, china kuangkuang xia, Little Warriors Swastik Arora, Young Champions jason hu.
 * Gallery: Rohit Dey (stillness, balance), Nong, Franck Ridel, 五玄土 ORIENTO, Saksham Gangwar, Yanhao Fang,
 * David Redo, Annie Spratt, Jason Leung, Bree S, rajat sarki.
 */
/** Three photos per homepage slide, shown as a row of arches. */
export const heroPhotos: Record<'neuroscience' | 'learning' | 'civilizations', Photo[]> = {
  neuroscience: [
    { src: '/images/hero-wheel.jpg', alt: 'A carved stone chariot wheel on an ancient Indian temple', label: 'Ancient wisdom', caption: 'Where it begins' },
    { src: '/images/hero-meditation.jpg', alt: 'A young girl sitting quietly with her eyes closed, the sun behind her head', label: 'Daily practice', caption: 'Breath & attention' },
    { src: '/images/hero-brain.jpg', alt: 'A glowing outline of a brain above an open hand', label: 'Neuroscience', caption: 'How the brain learns' },
  ],
  learning: [
    { src: '/images/hero-chalk.jpg', alt: 'A student in school uniform writing on a blackboard', label: 'Focus', caption: 'Steady attention' },
    { src: '/images/hero-abacus.jpg', alt: 'A wooden abacus on a blue table', label: 'Logic', caption: 'Clear reasoning' },
    { src: '/images/hero-paint.jpg', alt: 'A child dipping a brush into bright paints', label: 'Creativity', caption: 'Free imagination' },
  ],
  civilizations: [
    { src: '/images/hero-india.jpg', alt: 'A row of lit clay oil lamps', label: 'Indian mind', caption: 'Inner mastery' },
    { src: '/images/hero-japan.jpg', alt: 'A stone lantern in a moss garden', label: 'Japanese craft', caption: 'Discipline & flow' },
    { src: '/images/hero-china.jpg', alt: 'A round moon gate opening onto a green garden', label: 'Chinese strategy', caption: 'Adaptability & action' },
  ],
};

/** Each chapter: one large photo, one tall, two small. */
export const galleryChapters: { title: string; text: string; photos: Photo[] }[] = [
  { title: 'Stillness', text: 'Breath, quiet and the habit of paying attention.', photos: [
    { src: '/images/gallery/stillness.jpg', alt: 'A young girl in white meditating in a beam of window light', label: 'A quiet beam of light' },
    { src: '/images/gallery/lotus.jpg', alt: 'A white water lily reflected in dark water', label: 'Rooted, and open' },
    { src: '/images/gallery/bowl.jpg', alt: 'A singing bowl engraved with a sacred symbol', label: 'One clear note' },
    { src: '/images/gallery/tea.jpg', alt: 'Steam rising as tea is poured into a row of cups', label: 'Care in small things' },
  ] },
  { title: 'Movement', text: 'Balance, rhythm and energy that flows.', photos: [
    { src: '/images/gallery/dance.jpg', alt: 'A dancer in white turning in a stone archway', label: 'Grace, mid-turn' },
    { src: '/images/gallery/taichi.jpg', alt: 'A person practising tai chi beside a sunlit wall', label: 'Moving with the light' },
    { src: '/images/gallery/kite-flying.jpg', alt: 'A silhouette flying a kite on a beach at dusk', label: 'Letting go, holding on' },
    { src: '/images/gallery/balance.jpg', alt: 'A girl in white balancing in tree pose', label: 'Finding centre' },
  ] },
  { title: 'Discovery', text: 'Curiosity, craft and the joy of learning together.', photos: [
    { src: '/images/gallery/books.jpg', alt: 'A reader seen from above, surrounded by open books', label: 'A circle of stories' },
    { src: '/images/gallery/cranes.jpg', alt: 'Red and gold origami cranes hanging in the air', label: 'Patience, folded' },
    { src: '/images/gallery/colour.jpg', alt: 'A child’s hands spreading bright paint', label: 'Thinking in colour' },
    { src: '/images/gallery/friends.jpg', alt: 'Three children laughing together on a bench', label: 'Better together' },
  ] },
];

export const programSlugs = ['little-warriors', 'young-champions'] as const;
export type ProgramSlug = typeof programSlugs[number];
const programSource = {
  'little-warriors': { chapter: 5, involvement: 'Parent Involvement', learner: 'child', photo: { src: '/images/little-warriors.jpg', alt: 'Two young boys sharing a picture book at a school desk', position: '48% 40%' } },
  'young-champions': { chapter: 6, involvement: 'Parent & School Involvement', learner: 'teen', photo: { src: '/images/young-champions.jpg', alt: 'Teenage students writing at a long table in a library', position: '50% 70%' } },
} satisfies Record<ProgramSlug, { chapter: number; involvement: string; learner: string; photo: Photo }>;

/** Splits "Label (detail)" into its two parts. */
const bracketed = (text: string) => { const match = text.match(/^(.*?)\s*\((.*)\)$/); return match ? { label: match[1], detail: match[2] } : { label: text, detail: '' }; };
const sentence = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

/** Everything a program page shows, read from the framework document. Its "5.1"-style headings are lookup keys only. */
export function programDetail(slug: ProgramSlug) {
  const { chapter, involvement, learner, photo } = programSource[slug];
  const blocks = (part: number, title: string) => frameworkSection(`${chapter}.${part} ${title}`);
  const rows = (list: Block[]) => list.find(b => b.rows)?.rows ?? [];
  const overview = Object.fromEntries(rows(blocks(1, 'Program Overview')).slice(1)) as Record<string, string>;
  const [aimsIntro, ...aims] = blocks(2, 'Program Objectives').map(b => b.text ?? '');
  const [[unit, , ...streamHeads], ...weeks] = rows(blocks(3, 'Curriculum Structure'));
  const streams = streamHeads.map(bracketed).map(({ label, detail }) => ({ name: label, focus: detail }));
  const assessment = blocks(4, 'Assessment & Certification');
  const certificateIds = rows(frameworkSection('7.2 Certificate ID System'));
  const ages = overview['Age Group'].replace(' years', '');
  return {
    slug, photo, learner, involvement, unit, streams, ages, aims,
    name: overview['Program Name'], subtitle: overview['Subtitle'], tagline: overview['Tagline'], endorsement: overview['Endorsement'],
    aimsIntro: aimsIntro.replace(/:$/, '…').replace(/(\d)-/, '$1\u2011'), // non-breaking hyphen keeps "9-weekend" together
    facts: [
      { label: 'Age group', value: overview['Age Group'] },
      { label: 'Duration', value: overview['Duration'].toLowerCase() },
      ...overview['Format'].split(' + ').map(bracketed).map(({ label, detail }) => ({ label: sentence(label), value: detail })),
    ],
    weeks: weeks.map(([number, theme, ...cells]) => ({
      number, theme,
      cells: cells.map((text, i) => ({ stream: streams[i].name, text })),
    })),
    levels: rows(assessment).slice(1).map(([name, completion, requirements]) => ({ name, completion, certificateId: certificateIds.find(([program, level]) => program === overview['Program Name'] && name.startsWith(level))?.[2] ?? '', requirements: requirements.split('; ').map(sentence) })),
    awards: assessment.flatMap(b => { const [name, who] = b.text?.split(' — ') ?? []; return who ? [{ name, who }] : []; }),
    touchpoints: rows(blocks(5, involvement)).slice(1).map(([touchpoint, purpose]) => { const { label, detail } = bracketed(touchpoint); return { title: label, when: detail || 'Every week', purpose }; }),
  };
}

/** About page content, read from the landing document and the framework's Four-Stream chapter. */
export function aboutDetail() {
  const rows = (title: string) => frameworkSection(title).find(b => b.rows)?.rows?.slice(1) ?? [];
  const text = (title: string) => frameworkSection(title).filter(b => b.text).map(b => b.text!);
  const [, intro, ...statements] = section('ABOUT VDK SCIENCE BRAIN GYM').map(b => titled(b.text ?? ''));
  const [ruleIntro, rulePrinciple] = text('4.3 The Seven-Second Rule (Child Adaptation)');
  const [heartIntro, heartLine = '', heartNote] = text('4.4 The Heart-First Principle (Child Adaptation)');
  const split = heartLine.indexOf('."');
  const seconds = (value: string) => value.match(/\d+/g)!.map(Number);
  return {
    intro: intro.title,
    statements: statements.map(s => ({ label: s.title.replace(/^Our /, ''), text: s.text })),
    streams: rows('4.1 The Four Streams').map(([name, civilization, principle, practice]) => ({ name, civilization, principle, practice })),
    skills: rows('4.2 The Five Super Skills').map(([name, primary, secondary]) => ({ name, primary, secondary: secondary.split(' + ') })),
    rule: { intro: ruleIntro, principle: rulePrinciple.replace(/^Principle:\s*/, ''), ages: rows('4.3 The Seven-Second Rule (Child Adaptation)').map(([ages, hold, method]) => { const [from, to = from] = seconds(hold); return { ages, hold, method, from, to }; }) },
    heart: { intro: heartIntro, quote: heartLine.slice(1, split + 1), line: heartLine.slice(split + 2).trim(), note: heartNote },
  };
}
