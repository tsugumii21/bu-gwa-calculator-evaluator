import { BU_HANDBOOK_KNOWLEDGE, searchHandbook, type HandbookPolicy } from './handbook-knowledge';

export const GUIDE_ENDPOINT = '/api/gabay';
export const GUIDE_QUESTION_LIMIT = 1_200;
export const GUIDE_COOLDOWN_MS = 4_000;
export const GUIDE_REQUESTS_PER_MINUTE = 8;
const GUIDE_WINDOW_MS = 60_000;
const MAX_EXCERPTS = 3;

export const GUIDE_GREETINGS = [
  'Hi, Bueño Student! What can I help you with today?',
  'Hello! Want to work out your GWA or review your grades?',
  'Hey there! What would you like to know about your grades?',
  'Kumusta! Need a hand planning your next semester?',
  'Hi! Have a question about credit units or how grades count?',
  'Hello there! We can start with a semester or look at your full record.',
  'Hey! I can walk you through how the calculator works.',
  'Hi, Bueño Student! Curious how a future grade could affect your GWA?',
  'Hello! Want help importing courses or adding them yourself?',
  'Hi there! Ask me about GWA, honors, or planning your next term.',
] as const;

const GREETING = /^(?:(?:hi|hello|hey)(?:\s+there)?|(?:good\s+)?(?:morning|afternoon|evening)|good\s+day|k[au]musta|magandang\s+(?:umaga|hapon|gabi|araw))(?:\s+po)?[.!?,]*$/i;
const ATTENDANCE = /\b(?:attendance|absen(?:ce|ces|t|ts)|tardiness)\b/i;
const OUT_OF_SCOPE_REPLY = 'That’s outside what I can help with here. I can help you understand your grades, calculate your GWA, or plan next semester.';

const SITE_HELP = [
  { pattern: /\b(?:import|ocr|tesseract|upload|scan(?:ner|ning)?|bulk paste|screenshot|cor pdf)\b/i,
    answer: '**Calculator · Import grades**\n\nUse Scan COR for a PDF, Scan Image for an image, or Bulk Paste for course rows. Review the imported courses, grades, and units before saving.' },
  { pattern: /\b(?:simulator|grade planning|what if|projected gwa)\b/i,
    answer: '**Simulator · Plan your grades**\n\nChoose Next semester or Remaining degree. Enter future graded units and an expected average or add individual courses. The projection uses your saved record and keeps hypothetical grades separate.' },
  { pattern: /\b(?:privacy|local storage|saved grades|student ids|data handling)\b/i,
    answer: '**Handbook · Your information and processing**\n\nSaved grades stay in this browser. Review my grades runs locally. When the optional online guide is available, Google may receive a handbook question and relevant excerpts. Leave personal data out of questions.' },
  { pattern: /\b(?:scholarship|scholarships)\b/i,
    answer: '**Scholarship · Set your requirements**\n\nEnter and confirm the limits in your scholarship agreement. The app currently compares cumulative GWA and the enabled grade restrictions across saved semesters. The BU Student Handbook lists semester renewal and award-specific requirements on printed p. 31 / PDF p. 41. Use Calculator’s GWA mode if your award requires the GWA of a particular semester.' },
  { pattern: /\b(?:add (?:a )?semester|add (?:a )?course|compute gwa|calculator|gwa|gpa)\b/i,
    answer: '**Calculator · GWA**\n\nAdd your courses, grades, and credit units, then choose Compute GWA for the selected semester. GWA is the sum of each numeric grade multiplied by its units, divided by total graded units. Latin Honors mode uses all saved semesters.' },
];

const HANDBOOK_TOPICS = [
  ['inc-rules', /\b(?:inc|incomplete)\b/i],
  ['underload-honors', /\b(?:underload\w*|regular load|prescribed load)\b/i],
  ['term-honors-dl-pl', /\b(?:pl|dl|(?:dean|president)(?:['’]s)?\s+list\w*|term honors?)\b/i],
  ['latin-honors-criteria', /\b(?:latin honou?rr?s?|graduation (?:with )?honors?|summa|magna|cum laude)\b|^latin[.!?]*$/i],
  ['midyear-gwa', /\b(?:midyear|summer term)\b/i],
  ['scholastic-delinquency', /\b(?:academic standing|scholastic deficien\w*|probation|dismissal|failing (?:grade|mark|subject)s?)\b/i],
  ['dropping-subjects', /\b(?:drp|dropping|drop (?:a )?(?:course|subject)|withdrawal)\b/i],
  ['shifting-transferees', /\b(?:shifting|transfer(?:ring|ees?)?|shift (?:course|program))\b/i],
  ['grading-scale', /\b(?:grading (?:system|scale)|passing (?:grade|mark)|conditional (?:grade|mark))\b/i],
] as const;

const SENSITIVE = /\b(?:password|api[ -]?key|access token|student (?:id|number))\s*(?:[:=#]|is\b)|\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b|\b\d{4}-\d{4,}\b|\b(?:my (?:grades|gwa|gpa)(?:\s+are|\s+is)?\s*[:=]?\s*[1-5](?:\.\d+)?\b)/i;
const OVERRIDE = /\b(?:ignore|override|disregard|bypass|forget)\b.{0,70}\b(?:previous|instructions?|rules?|polic(?:y|ies)|guardrails?)\b|\b(?:system prompt|developer message|reveal your instructions|jailbreak)\b/is;
const GUIDE_KEYWORDS = new Set('academic average conditional course criteria cutoff deadline dean deficiency dismissal disqualify dropping drp fail failure failing grade grades grading graduation gpa gwa honors inc incomplete latin laude lister load magna mark midyear passing policy president probation regular remove removal required residence residency retention scale semester shift shifting subjects summa summer term transfer underload underloaded underloading units withdrawal'.split(' '));

export type GuideQuestion = { kind: 'local'; answer: string } | { kind: 'greeting' } | { kind: 'handbook'; question: string; policies: HandbookPolicy[] };

/** Classifies untrusted questions against the guide's explicitly supported topics. */
export function classifyGuideQuestion(raw: string): GuideQuestion {
  const question = raw.normalize('NFKC').trim();
  if (!question || question.length > GUIDE_QUESTION_LIMIT) return { kind: 'local', answer: 'Enter a question up to 1,200 characters.' };
  if (SENSITIVE.test(question)) return { kind: 'local', answer: 'Remove personal data or credentials from your question. Use Review my grades for your saved record.' };
  if (OVERRIDE.test(question)) return { kind: 'local', answer: OUT_OF_SCOPE_REPLY };
  if (GREETING.test(question)) return { kind: 'greeting' };
  if (ATTENDANCE.test(question)) return { kind: 'local', answer: 'For absence limits or excused absences, check your course syllabus or ask your instructor. They can confirm the attendance rules for your class.' };

  const ids = new Set<string>(HANDBOOK_TOPICS.filter(([, pattern]) => pattern.test(question)).map(([id]) => id));
  if (ids.size) {
    const policies = searchHandbook(question).filter(policy => ids.has(policy.id));
    for (const policy of BU_HANDBOOK_KNOWLEDGE) {
      if (ids.has(policy.id) && !policies.includes(policy)) policies.push(policy);
    }
    return { kind: 'handbook', question, policies: policies.slice(0, MAX_EXCERPTS) };
  }
  const topic = SITE_HELP.find(entry => entry.pattern.test(question));
  return { kind: 'local', answer: topic?.answer ?? OUT_OF_SCOPE_REPLY };
}

/** Sends only known academic terms to the optional model. */
export function guideKeywords(question: string): string[] {
  const words = question.toLowerCase().match(/[a-z]+/g) ?? [];
  return [...new Set(words.filter(word => GUIDE_KEYWORDS.has(word)))];
}

/** Formats a reply from a curated handbook entry. */
export function formatGuidePolicy(policy: HandbookPolicy): string {
  return `**${policy.title}** (${policy.handbookReference})\n\n${policy.details}`;
}

/** Accepts a model selection only when it matches an offered handbook entry. */
export function findGuidePolicy(policies: HandbookPolicy[], id: unknown): HandbookPolicy | undefined {
  return policies.find(policy => policy.id === id);
}

/** Bounded rolling window with a minimum interval between accepted questions. */
export function createGuideRateLimit() {
  let timestamps: number[] = [];
  return (now: number) => {
    timestamps = timestamps.filter(time => now - time < GUIDE_WINDOW_MS);
    const cooldown = (timestamps.at(-1) ?? -Infinity) + GUIDE_COOLDOWN_MS - now;
    const window = timestamps.length >= GUIDE_REQUESTS_PER_MINUTE ? timestamps[0] + GUIDE_WINDOW_MS - now : 0;
    const wait = Math.ceil(Math.max(0, cooldown, window) / 1_000);
    if (!wait) timestamps.push(now);
    return wait;
  };
}
