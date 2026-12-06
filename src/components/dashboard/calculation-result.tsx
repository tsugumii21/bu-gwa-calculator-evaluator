import { useCallback } from 'react';
import { Award, Crown, ShieldCheck, X } from 'lucide-react';

import type { CalculationMode, buildCalculationReport } from '../../core/calculation-report';
import { LATIN_HONOR_RANGES } from '../../core/latin-honors';
import { useAccessibleDialog } from '../../hooks/useAccessibleDialog';
import { RESULT_MOMENTS, SUPPORT_MOMENT_INDEX } from '../illustrations/result-moments';
import { MascotReference } from '../illustrations/mascot-reference';
import { getResultQuotes } from './result-quotes';

type Report = ReturnType<typeof buildCalculationReport>;
type ResultProps = { report: Report; mode: CalculationMode; scope: string; isCurrent: boolean; quote?: string };
const TERM_RESULT_SCENES = {
  president: 'results-president', dean: 'results-dean', none: 'results-support',
} as const;
const LATIN_RESULT_SCENES = {
  summa: 'results-latin-summa', magna: 'results-latin-magna', 'cum-laude': 'results-latin-cum-laude',
} as const;
export const UNOFFICIAL_NOTICE = 'Unofficial estimate for personal academic planning. Not an official Bicol University grade computation or confirmation of Latin honors. Final grades and eligibility are determined by the University Registrar.';
export const LATIN_UNOFFICIAL_NOTICE = 'Unofficial estimate based on the grades entered. Final graduation honors are determined by the Bicol University Office of the University Registrar.';

function selectLatinRangeScene(report: Report, isCurrent: boolean) {
  if (!isCurrent || report.latinIssues.length > 0) return null;
  const rank = report.bracketLevel;
  if (rank === 'summa' || rank === 'magna' || rank === 'cum-laude') return LATIN_RESULT_SCENES[rank];
  return null;
}

/** Shared numeric evidence with an outcome-specific, accessible result presentation. */
export function CalculationResult({ report, mode, isCurrent }: ResultProps) {
  const honor = !isCurrent ? 'Awaiting recomputation' : mode === 'gwa' ? report.termHonor?.label ?? 'Pending'
    : report.bracket?.startsWith('Outside') ? 'Not eligible for Latin honors' : `Current range: ${report.bracket ?? 'Not available'}`;
  const latinRangeScene = mode === 'latin' ? selectLatinRangeScene(report, isCurrent) : null;
  const termLevel = report.termHonor?.level ?? 'none';
  const level = mode === 'gwa' ? termLevel : latinRangeScene && report.latin.stage === 'targets-met' ? 'latin' : 'none';
  const Icon = level === 'president' ? Crown : level === 'dean' || level === 'latin' ? Award : ShieldCheck;
  const isPending = !isCurrent || (mode === 'gwa' ? ['Pending', 'Provisional'].includes(honor) : level === 'none');
  const tone = isPending ? 'pending' : level === 'none' ? report.standing.level : level;
  const scene = mode === 'latin'
    ? latinRangeScene ?? 'results-latin-support'
    : TERM_RESULT_SCENES[isCurrent ? termLevel : 'none'];
  return <section className="v2-calculation-result" aria-label="Calculation result">
    <div className="result-hero">
      <div className="result-numbers">
        <strong>{isCurrent && report.stats.gradedUnits > 0 ? report.stats.cumulativeGWA.toFixed(4) : '—'}</strong>
        <span className="result-average-label">{mode === 'gwa' ? 'Semester GWA' : 'Cumulative GWA'}</span>
        <span className={`result-honor result-honor-${tone}`}><Icon size={18} aria-hidden="true" />{honor}</span>
      </div>
      <MascotReference scene={scene} className="result-mascot" />
    </div>
    <dl className="result-counts">
      <div><dt>courses</dt><dd>{report.stats.totalCourses}</dd></div>
      <div><dt>graded units</dt><dd>{isCurrent ? report.stats.gradedUnits : '—'}</dd></div>
      <div><dt>pending grades</dt><dd>{report.pending}</dd></div>
    </dl>
  </section>;
}

/** One explanation for the full-record range, evidence and requirements that BU must verify. */
export function LatinCalculationDetails({ report, isCurrent }: { report: Report; isCurrent: boolean }) {
  const { totalPoints, gradedUnits, cumulativeGWA } = report.stats;
  return <div className="v2-honor-evidence">
    <section>
      <h3>How cumulative GWA is calculated</h3>
      <p>Each course grade is weighted by its units. The calculation combines every saved semester, including Midyear.</p>
      <div className="v2-latin-formula">
        <p><strong>Cumulative GWA = total weighted points ÷ total graded units</strong></p>
        {isCurrent && gradedUnits > 0 && <p><strong>Your record:</strong> {totalPoints} weighted points ÷ {gradedUnits} graded units = <strong>{cumulativeGWA.toFixed(4)}</strong></p>}
      </div>
      <p><strong>Example:</strong> A 1.00 in 3 units and a 2.00 in 6 units yield (1.00 × 3 + 2.00 × 6) ÷ 9 = 1.6667. The 6-unit grade carries twice the weight.</p>
    </section>
    <section>
      <h3>Which grades count</h3>
      <ul>
        <li><strong>Included:</strong> valid numeric grades with positive credit units, including 4.00 and 5.00, which also require review. Use courses credited toward your degree.</li>
        <li><strong>Excluded:</strong> blank grades, INC, DRP and zero-credit courses. Missing grades and load issues may still require review.</li>
      </ul>
    </section>
    <section>
      <h3>Latin honors GWA ranges</h3>
      <dl className="v2-latin-ranges">{LATIN_HONOR_RANGES.map(({ label, range }) => <div key={label}>
        <dt>{label}</dt><dd>{range}</dd>
      </div>)}</dl>
      <p>The calculator displays four decimal places. A GWA above 1.7500 is outside these ranges.</p>
    </section>
    <section>
      <h3>Graduation requirements</h3>
      <ul>
        <li><strong>Academic record:</strong> prescribed curriculum and regular loads, applicable residence, and no numeric subject grade above 3.00.</li>
        <li><strong>Items to review:</strong> pending grades, INC, conditional or failing grades, underload and drops that change your load.</li>
        <li><strong>BU verification:</strong> degree credits, repeated or transferred courses, curriculum completion and residence. BU uses official enrollment records to confirm residence.</li>
      </ul>
    </section>
    <section>
      <h3>What your result means</h3>
      {isCurrent && <p><strong>{report.latin.label}.</strong> {report.latin.note}</p>}
      {isCurrent && report.latinIssues.length > 0 && <ul>{report.latinIssues.map(issue => <li key={issue}>{issue}</li>)}</ul>}
      <ul>
        <li><strong>Current range:</strong> where the grades entered fall. This is unofficial and describes the record so far.</li>
        <li><strong>Partial record:</strong> entered totals fall short of your optional curriculum targets.</li>
        <li><strong>Requirements need review:</strong> recorded grades or loads need attention.</li>
        <li><strong>Entered targets reached:</strong> your entered totals meet your targets. BU still verifies completion and eligibility.</li>
      </ul>
    </section>
    <p className="v2-reference-note">BU Student Handbook, Reprinted Version 2019, Graduation with Honors, printed pp. 20–21 / PDF pp. 30–31.</p>
  </div>;
}

function ResultDetails({ report, mode, isCurrent }: ResultProps) {
  return <details className={mode === 'latin' ? 'result-evidence result-evidence-latin' : 'result-evidence'}>
    <summary>{mode === 'latin' ? 'Calculation & graduation requirements' : 'Calculation & recognition details'}</summary>
    <p>Recorded units: <strong>{report.stats.totalUnits}</strong>. Recorded units are not necessarily earned credits.</p>
    {!isCurrent ? <p>Your entries changed. Compute again to update this result.</p> : <>
      {mode === 'gwa' && <p>{report.termHonor?.reason}</p>}
      <p>{report.standing.reason}</p>
      {mode === 'gwa' && <p>GWA = Σ (grade × units) ÷ Σ graded units. Comparisons use the unrounded average.</p>}
    </>}
    {mode === 'latin' && <LatinCalculationDetails report={report} isCurrent={isCurrent} />}
    {mode === 'gwa' && <p>{UNOFFICIAL_NOTICE}</p>}
  </details>;
}

/** Focus-protected result dialog matching the approved artwork-led reference. */
export function CalculationDialog(props: ResultProps & { isOpen: boolean; onClose: () => void }) {
  const { isOpen, onClose, report, mode, isCurrent } = props;
  const close = useCallback(() => onClose(), [onClose]);
  const ref = useAccessibleDialog(isOpen, close);
  if (!isOpen) return null;
  const currentQuote = isCurrent ? props.quote ?? getResultQuotes(mode, report)?.[0] : undefined;
  const quote = currentQuote ?? RESULT_MOMENTS[SUPPORT_MOMENT_INDEX][1];
  const outcomeNote = isCurrent ? mode === 'latin' ? report.latin.note
    : report.termHonor?.label === 'Provisional' ? report.termHonor.reason : null : null;
  return <div className="modal-overlay v2-calculation-overlay" role="dialog" aria-modal="true" aria-labelledby="calculation-dialog-title" ref={ref}>
    <div className="modal-content v2-calculation-dialog">
      <header><div><h2 id="calculation-dialog-title">{mode === 'gwa' ? 'Your semester result' : 'Your Latin honors review'}</h2><p className="result-scope">{props.scope}</p></div>
        <button type="button" className="result-close" onClick={close} aria-label="Close calculation result"><X size={24} aria-hidden="true" /></button></header>
      <CalculationResult {...props} />
      <blockquote className="result-quote">“{quote}”</blockquote>
      {outcomeNote && <p className="result-provisional">{mode === 'latin' && <strong>{report.latin.label}. </strong>}{outcomeNote}</p>}
      {mode === 'latin' && <p className="result-notice">{LATIN_UNOFFICIAL_NOTICE}</p>}
      <ResultDetails {...props} />
      <footer className="result-footer">{mode === 'gwa' && <p className="result-notice">Unofficial academic estimate</p>}
        <button type="button" className="result-return" onClick={close}>Back to my courses</button></footer>
    </div>
  </div>;
}
