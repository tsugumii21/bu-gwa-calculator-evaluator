import type { CalculationMode, buildCalculationReport } from '../../core/calculation-report';

type QuoteReport = Pick<ReturnType<typeof buildCalculationReport>, 'termHonor' | 'bracketLevel'>;

const SEMESTER_QUOTES = {
  "President's Lister": [
    'This was an exceptional semester. Take a moment to notice what helped you do your best work.',
    'Celebrate the result, and remember the ordinary study days that helped you get here.',
    'Give yourself credit for the work behind this result. You can carry those habits into harder classes.',
    'A strong semester is worth celebrating. So is finding a way to study that works for you.',
    'Enjoy seeing your hard work reflected in the numbers. You can be proud of this term.',
  ],
  "Dean's Lister": [
    'This is a strong result. Pick one habit from this semester that you want to keep.',
    'Give yourself a minute to enjoy how well this term went before planning the next one.',
    'Think back to a topic that finally clicked this semester. That progress deserves its own celebration.',
    'You put together a strong semester, one course at a time. Take some pride in that.',
    'Keep the study routines that helped, and give yourself permission to change the ones that didn’t.',
  ],
  'Good Academic Standing': [
    'Passing your courses is worth acknowledging. You have a solid term to build on.',
    'Before you set a new goal, give yourself credit for the courses you completed this semester.',
    'Take one thing that worked this term and use it again in a course you find harder.',
    'If you want to improve next term, start with one subject and one study habit you can change.',
    'A passing semester gives you room to decide what matters next. Choose a goal that fits your actual workload.',
  ],
  'Not Eligible': [
    'It’s okay to feel disappointed. Start with the grade that needs attention and ask what options are available.',
    'You can take this result seriously and still be kind to yourself. Begin with one conversation about that course.',
    'Before planning another term, find out what you need to resolve in this one.',
    'If you’re unsure what to do next, bring your record to an adviser and ask about the first step.',
    'Give yourself a moment to take this in. Then focus on the part of the record you can address first.',
  ],
  Provisional: [
    'Some grades are still missing. Give yourself time to see the complete picture.',
    'You can check what’s entered today and revisit the result when the remaining grades arrive.',
    'Start with the entry you’re waiting on. Once it’s resolved, you’ll have a clearer result.',
    'A partial average can help you plan for now. Leave room for it to change.',
    'Take the next step you can verify, whether that means checking a pending grade or following up on an INC.',
  ],
  'Midyear Term': [
    'Midyear moves quickly. Take a moment to appreciate what you learned in a shorter term.',
    'Think about what helped you keep up during Midyear. That’s worth bringing into your next semester.',
    'Give your Midyear work its share of attention when you look back on your academic year.',
    'Finishing a course on a compressed schedule takes planning. Give yourself credit for getting through it.',
    'What made studying easier this Midyear? Keep that in mind before your next busy term.',
  ],
} satisfies Record<string, readonly [string, string, string, string, string]>;

const LATIN_QUOTES = {
  summa: [
    'Your cumulative GWA is in the highest honors range. Take a moment to appreciate the work across the whole record.',
    'Look back at the courses you once worried about. They’re part of the strong record you have today.',
    'Celebrate reaching this range. Think about the decisions that helped you maintain strong results across terms.',
    'This average reflects a long stretch of learning. Pick a moment along the way that you’re especially proud of.',
    'Give yourself time to enjoy this result. There’s a lot of coursework behind that one number.',
  ],
  magna: [
    'Your record is in the Magna Cum Laude range. You can be proud of the work across those semesters.',
    'Think about the study habits that held up even when the workload changed. Those are worth keeping.',
    'A strong cumulative average takes shape across many courses. Take a moment to appreciate the ones that challenged you.',
    'Enjoy where your record stands today. Give yourself credit for the adjustments that helped you keep learning.',
    'Every term contributed to this result. Look back at one semester that taught you how to study better.',
  ],
  'cum-laude': [
    'Your cumulative GWA falls in the Cum Laude range. Take a moment to appreciate how far your coursework has brought you.',
    'It’s worth celebrating the progress you’ve made across terms, especially in the courses you found hardest.',
    'Your record is in the Cum Laude range today. If you have courses left, give the next one the attention it deserves.',
    'Look back at one skill you gained along the way. That’s something you’ll carry beyond this result.',
    'Make room to enjoy seeing your record in this range. You can check the remaining requirements when you’re ready.',
  ],
  regular: [
    'If you hoped for a different result, it’s okay to feel that. Give yourself time before deciding what to focus on next.',
    'Take stock of the courses you finished and the skills you gained. They still belong to you.',
    'If you have units left, use this result to set a realistic goal for them.',
    'Give yourself a fair account of your time in school. Include the work you completed and the things you can do now.',
    'Your next application, project, or job can show what you learned. Think of one piece of work you’d be proud to share.',
  ],
} satisfies Record<string, readonly [string, string, string, string, string]>;

/** Matches the headline result even when Latin honors eligibility still needs review. */
export function getResultQuotes(mode: CalculationMode, report: QuoteReport): readonly string[] | undefined {
  if (mode === 'latin') {
    const level = report.bracketLevel;
    if (level === 'summa' || level === 'magna' || level === 'cum-laude' || level === 'regular') return LATIN_QUOTES[level];
    return undefined;
  }

  if (report.termHonor?.level === 'president') return SEMESTER_QUOTES["President's Lister"];
  if (report.termHonor?.level === 'dean') return SEMESTER_QUOTES["Dean's Lister"];
  const label = report.termHonor?.label;
  if (label === 'Good Academic Standing' || label === 'Not Eligible' || label === 'Provisional' || label === 'Midyear Term') return SEMESTER_QUOTES[label];
  return undefined;
}

/** Selects an eligible quote while avoiding an immediate repeat. */
export function chooseResultQuote(quotes: readonly string[] | undefined, previous?: string) {
  const choices = quotes?.filter(quote => quote !== previous);
  return choices?.length ? choices[Math.floor(Math.random() * choices.length)] : quotes?.[0];
}
