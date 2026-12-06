import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useAppStore, useSemesterStore } from '../../store';
import { buildCalculationReport, selectCalculationTerms, type CalculationMode } from '../../core/calculation-report';
import { ActionToolbar } from '../toolbar/ActionToolbar';
import { BulkPasteModal } from '../modals/BulkPasteModal';
import { RecordReviewDialog } from '../modals/record-review-dialog';
import { CorScanModal } from '../scanner/CorScanModal';
import { PhotoScanModal } from '../scanner/PhotoScanModal';
import { ImportSuccessModal } from '../modals/ImportSuccessModal';
import { ScrollToTopBtn } from '../common/ScrollToTopBtn';
import { MascotReference } from '../illustrations/mascot-reference';
import { CalculationDialog, LATIN_UNOFFICIAL_NOTICE, UNOFFICIAL_NOTICE } from './calculation-result';
import { CalculatorRecords } from './calculator-records';
import { ScopedSummary } from './scoped-summary';
import { ComputationDialog } from '../animations/computation-dialog';
import { getRandomAnimation, peekNextAnimation, type AnimationEntry } from '../animations/animations';
import { loadLottieAsset } from '../animations/lottie-assets';
import { chooseResultQuote, getResultQuotes } from './result-quotes';

const COMPUTATION_VIEWING_DURATION_MS = 2_700;

export const CalculatorView: React.FC = () => {
  const semesters = useSemesterStore((s) => s.semesters);
  const addSemester = useSemesterStore((s) => s.addSemester);
  const computeAllSemesters = useSemesterStore((s) => s.computeAllSemesters);
  const computeSemester = useSemesterStore(s => s.computeSemester);
  const degreeRequirements = useAppStore(s => s.degreeRequirements);
  const [mode, setMode] = useState<CalculationMode>('gwa');
  const [selectedId, setSelectedId] = useState('');
  const [collapsedByMode, setCollapsedByMode] = useState<Record<CalculationMode, Record<string, boolean>>>({
    gwa: {},
    latin: {},
  });
  const collapsedTerms = collapsedByMode[mode];
  const selectMode = (nextMode: CalculationMode) => {
    if (nextMode === mode) return;
    if (nextMode === 'latin') {
      setCollapsedByMode(previous => ({
        ...previous,
        latin: Object.fromEntries(semesters.map(term => [term.id, true])),
      }));
    }
    setMode(nextMode);
    setAlertMessage(null);
  };
  const updateTermCollapse = (id: string, isCollapsed: boolean) => {
    setCollapsedByMode(previous => ({
      ...previous,
      [mode]: { ...previous[mode], [id]: isCollapsed },
    }));
  };
  const activeId = semesters.some(term => term.id === selectedId) ? selectedId : semesters[0]?.id ?? '';
  const terms = selectCalculationTerms(semesters, mode, activeId);
  const report = buildCalculationReport(terms, mode === 'latin' ? degreeRequirements : undefined);
  const stats = report.stats;
  const [latinComputedSignature, setLatinComputedSignature] = useState('');
  const currentSignature = `${mode}:${report.signature}`;
  const isCurrent = mode === 'gwa'
    ? terms[0]?.computed === true && report.errors.length === 0 && stats.gradedUnits > 0
    : latinComputedSignature === report.signature;
  const [isResultOpen, setIsResultOpen] = useState(false);
  const closeResult = useCallback(() => setIsResultOpen(false), []);
  const scope = mode === 'gwa' ? terms[0]?.title ?? 'Select a semester' : `${terms.length} semester${terms.length === 1 ? '' : 's'} in this record`;

  const [alertMessage, setAlertMessage] = useState<string | null>(null);
  const [isComputing, setIsComputing] = useState(false);
  const [computationAnimation, setComputationAnimation] = useState<AnimationEntry | null>(null);
  const [resultQuote, setResultQuote] = useState<{ signature: string; text: string | undefined } | null>(null);
  const pendingComputation = useRef('');

  const preloadComputation = useCallback(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const next = peekNextAnimation('compute');
    // Warm-up failure is retryable when the visible loader subscribes.
    if (next.src) void loadLottieAsset(next.src);
  }, []);

  useEffect(() => {
    if (isComputing) return;
    if ('requestIdleCallback' in window) {
      const idle = window.requestIdleCallback(preloadComputation, { timeout: 1_000 });
      return () => window.cancelIdleCallback(idle);
    }
    const timer = setTimeout(preloadComputation, 0);
    return () => clearTimeout(timer);
  }, [isComputing, preloadComputation]);

  const handleComputeIntent = (event: React.SyntheticEvent<HTMLElement>) => {
    if (!isComputing && event.target instanceof Element && event.target.closest('.btn-compute-trigger')) {
      preloadComputation();
    }
  };

  const handleComputeAll = () => {
    if (pendingComputation.current) return;
    if (report.errors.length || stats.gradedUnits === 0) {
      setAlertMessage(report.errors[0] ?? 'Enter at least one valid numeric grade with positive units before computing.');
      return;
    }
    setAlertMessage(null);
    pendingComputation.current = currentSignature;
    setComputationAnimation(getRandomAnimation('compute'));
    setIsComputing(true);
  };

  const finishComputation = () => {
    if (!pendingComputation.current) return;
    const expectedSignature = pendingComputation.current;
    pendingComputation.current = '';
    setIsComputing(false);
    if (expectedSignature !== currentSignature) {
      setAlertMessage('Your entries changed. Compute again for the updated record.');
      return;
    }
    if (mode === 'gwa') computeSemester(activeId);
    else {
      computeAllSemesters();
      setLatinComputedSignature(report.signature);
    }
    const quotes = getResultQuotes(mode, report);
    setResultQuote(previous => ({ signature: currentSignature, text: chooseResultQuote(quotes, previous?.text) }));
    setIsResultOpen(true);
  };


  // Modals state
  const [isBulkPasteOpen, setIsBulkPasteOpen] = useState(false);
  const [isAchievementsOpen, setIsAchievementsOpen] = useState(false);
  const [isCorScanOpen, setIsCorScanOpen] = useState(false);
  const [isPhotoScanOpen, setIsPhotoScanOpen] = useState(false);
  const requestedSemesterFocus = useRef<string | null>(null);
  useEffect(() => {
    if (isAchievementsOpen || !requestedSemesterFocus.current) return;
    const id = requestedSemesterFocus.current;
    requestedSemesterFocus.current = null;
    const frame = requestAnimationFrame(() => {
      const card = document.getElementById(`semester-${id}`);
      card?.focus({ preventScroll: true });
      card?.scrollIntoView({ block: 'start' });
    });
    return () => cancelAnimationFrame(frame);
  }, [isAchievementsOpen]);
  const editRecordSemester = (id: string) => {
    requestedSemesterFocus.current = id;
    setSelectedId(id);
    updateTermCollapse(id, false);
    setIsAchievementsOpen(false);
  };
  const [successInfo, setSuccessInfo] = useState<{
    isOpen: boolean;
    count: number;
    title: string;
    source: 'pdf' | 'screenshot';
  }>({
    isOpen: false,
    count: 0,
    title: '',
    source: 'pdf',
  });

  const handleAddSemester = () => {
    const semNumber = semesters.length + 1;
    const year = Math.ceil(semNumber / 2);
    const term = semNumber % 2 === 1 ? '1st Semester' : '2nd Semester';

    const id = crypto.randomUUID();
    addSemester({
      id,
      title: `Year ${year} - ${term}`,
      underload: false,
      computed: false,
      subjects: [
        { code: '', name: '', grade: '', units: 3 },
        { code: '', name: '', grade: '', units: 3 },
        { code: '', name: '', grade: '', units: 3 },
      ],
    });
    setSelectedId(id);
  };

  return (
    <div className="rd-welcome rd-calculator v2-calculator" data-mode={mode} onFocusCapture={handleComputeIntent} onPointerOver={handleComputeIntent}>
      <div className="v2-calculator-intro">
      <div className="rd-calculator-heading"><h1>Hey, Bueño Student.<br />Here’s where you stand.</h1></div>
      <MascotReference scene="calculator" className="v2-calculator-sky" />
      <div className="v2-mode-switch" role="group" aria-label="What to compute">
        {(['gwa', 'latin'] as const).map(value => <button type="button" key={value} aria-pressed={mode === value} onClick={() => selectMode(value)}>{value === 'gwa' ? 'GWA' : 'Latin Honors'}</button>)}
      </div>
      <ActionToolbar group="imports" onAddSemester={handleAddSemester} onOpenScanCor={() => setIsCorScanOpen(true)} onOpenScanPhoto={() => setIsPhotoScanOpen(true)} onOpenBulkPaste={() => setIsBulkPasteOpen(true)} onOpenAchievements={() => setIsAchievementsOpen(true)} />
      </div>
      <p>{mode === 'gwa' ? 'One semester at a time. Your other saved terms stay safe.' : 'All saved semesters are included, including Midyear. Enter the courses credited toward your degree.'}</p>
      {mode === 'latin' && <div className="v2-latin-actions">
        <button type="button" className="btn btn-compute-trigger" onClick={handleComputeAll} disabled={isComputing}>Compute Latin honors <span aria-hidden="true">→</span></button>
        <button type="button" id="btn-achievements" aria-haspopup="dialog" onClick={() => setIsAchievementsOpen(true)}>Record &amp; curriculum</button>
        <p>{scope} · one combined calculation</p>
      </div>}
      <ScopedSummary report={report} mode={mode} scope={scope} isCurrent={isCurrent} isStale={mode === 'latin' && !!latinComputedSignature && !isCurrent} terms={terms} />
      <p className="v2-unofficial">{mode === 'latin' ? LATIN_UNOFFICIAL_NOTICE : UNOFFICIAL_NOTICE}</p>
      {isCurrent && <button type="button" onClick={() => setIsResultOpen(true)}>View result details</button>}
      {/* ── PRINT ONLY OFFICIAL ACADEMIC TRANSCRIPT HEADER ── */}
      <div className="print-transcript-header">
        <h2>BICOL UNIVERSITY</h2>
        <h3>Unofficial Academic Planning Summary</h3>
        <div className="print-disclaimer">
          <i className="fa-solid fa-triangle-exclamation"></i> <strong>Disclaimer:</strong> This is an <strong>unofficial</strong> evaluation tool created to assist Bicol University students with GWA calculations and academic planning. This document is <strong>not</strong> an official transcript, certifiable record, or university-issued document.
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', marginTop: '10px', padding: '6px 0', borderTop: '1px solid #ccc' }}>
          <span><strong>{mode === 'gwa' ? 'Semester GWA' : 'Cumulative GWA'}:</strong> <span>{isCurrent ? stats.cumulativeGWA.toFixed(4) : 'Not computed'}</span> · {scope}</span>
          <span><strong>Graded Units:</strong> <span>{isCurrent ? stats.gradedUnits.toFixed(1) : '—'}</span></span>
          <span><strong>Date Generated:</strong> <span>{new Date().toLocaleDateString()}</span></span>
        </div>
      </div>

      {/* DASHBOARD SUMMARY CARDS */}

      {alertMessage && (
        <div
          role="alert"
          aria-live="polite"
          style={{
            background: 'rgba(239, 68, 68, 0.12)',
            border: '1px solid var(--color-danger)',
            color: 'var(--color-danger)',
            borderRadius: 'var(--radius-md)',
            padding: '12px 16px',
            marginBottom: 'var(--space-md)',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontSize: '0.88rem',
            fontWeight: 600,
          }}
        >
          <i className="fa-solid fa-circle-exclamation"></i>
          <span>{alertMessage}</span>
        </div>
      )}

      {/* TOOLBAR */}
      <CalculatorRecords semesters={semesters} selectedId={activeId} mode={mode} onSelect={setSelectedId} onAdd={handleAddSemester} onCompute={handleComputeAll}
        collapsedTerms={collapsedTerms} onToggleCollapse={id => updateTermCollapse(id, !collapsedTerms[id])} />


      {/* SEMESTERS CONTAINER */}
      {isComputing && computationAnimation && <ComputationDialog scope={scope} animation={computationAnimation} onFinish={finishComputation} minimumDurationMs={COMPUTATION_VIEWING_DURATION_MS} />}
      <CalculationDialog report={report} mode={mode} scope={scope} isCurrent={isCurrent} isOpen={isResultOpen} onClose={closeResult}
        quote={resultQuote?.signature === currentSignature ? resultQuote.text : undefined} />

      {/* MODALS */}
      <BulkPasteModal
        isOpen={isBulkPasteOpen}
        onClose={() => setIsBulkPasteOpen(false)}
      />


      <RecordReviewDialog
        isOpen={isAchievementsOpen}
        onClose={() => setIsAchievementsOpen(false)}
        onEditSemester={editRecordSemester}
      />

      <CorScanModal
        isOpen={isCorScanOpen}
        onClose={() => setIsCorScanOpen(false)}
        onSuccess={(count, title) => setSuccessInfo({ isOpen: true, count, title, source: 'pdf' })}
      />

      <PhotoScanModal
        isOpen={isPhotoScanOpen}
        onClose={() => setIsPhotoScanOpen(false)}
        onSuccess={(count, title) => setSuccessInfo({ isOpen: true, count, title, source: 'screenshot' })}
      />

      <ImportSuccessModal
        isOpen={successInfo.isOpen}
        onClose={() => {
          setSelectedId(semesters[semesters.length - 1]?.id ?? '');
          setSuccessInfo({ isOpen: false, count: 0, title: '', source: 'pdf' });
          requestAnimationFrame(() => document.querySelector<HTMLElement>('.v2-course-records')?.focus());
        }}
        count={successInfo.count}
        semesterTitle={successInfo.title}
        source={successInfo.source}
      />


      {/* Floating Scroll to Top Button */}
      <ScrollToTopBtn />
    </div>
  );

};
