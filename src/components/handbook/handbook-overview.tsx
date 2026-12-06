import { useState } from 'react';
import { HANDBOOK_PDF } from './handbook-reference';

const DISCLAIMER_CLAUSES = [
  ['Independence from Bicol University', [
    'The calculator is an independent, non-commercial project built by students. Bicol University, its Board of Regents, and University administration do not operate, sponsor, or endorse it.',
    'The project uses BU and campus names for identification, educational reference, and student community service.',
  ]],
  ['Who certifies grades and honors', [
    'GWA calculations, PL/DL estimates, Latin honors ranges, and scholarship results are for personal planning.',
    'The University Registrar and the relevant College Deans certify grades, confer graduation honors, and issue official documents.',
  ]],
  ['How you may use generated records', [
    'Use worksheets and printable grade rosters for personal planning and reference.',
    'Do not present or alter the calculator’s output for use as an official transcript, certified COR, or verified institutional record. Request certified documents from the University Registrar.',
  ]],
  ['Limits of your estimate', [
    'Missing grades, data-entry errors, curriculum requirements, and policy interpretation can affect results.',
    'Check your official curriculum and confirm graduation requirements, scholarship conditions, and course-load exceptions with your department chair or registrar.',
  ]],
  ['Privacy and data processing', [
    'Saved grades and preferences stay in this browser. COR PDFs and image scans are processed locally. The image scanner may download its OCR engine and language data.',
    'When online AI is configured, Google Gemini may receive Handbook topic keywords and relevant excerpts to help choose an entry. Saved grades and chat history stay in the browser. Keep portal credentials private.',
    'The project does not claim independently verified compliance with the Philippine Data Privacy Act (RA 10173).',
  ]],
] as const;

/** Original overview/disclaimer topics in the current accessible reading layout. */
export function HandbookOverview() {
  const [openClauses, setOpenClauses] = useState<Set<number>>(new Set());
  const isAllOpen = openClauses.size === DISCLAIMER_CLAUSES.length;
  const toggleClause = (index: number) => setOpenClauses(previous => {
    const next = new Set(previous);
    if (next.has(index)) next.delete(index); else next.add(index);
    return next;
  });
  return <>
    <section className="hb-card"><h2>What the calculator can tell you</h2><p className="hb-note"><strong>For personal planning.</strong> The calculator gives unofficial estimates. Confirm policies and approved exceptions with your college or the University Registrar.</p><p>Calculate your GWA, review semester recognition estimates, and plan future grades. The calculator supports COR PDF and screenshot imports and includes BU Academic Guide.</p><p>Academic references come from the BU Student Handbook, including BOR Resolution 89 s. 2006.</p><div className="hb-links"><a className="hb-primary" href={HANDBOOK_PDF} download="BU-Student-Handbook.pdf">Download Student Handbook PDF</a></div></section>
    <section className="hb-card"><h2>About Bicol University</h2><p>Bicol University (BU) is a state university in the Bicol Region, Philippines. Established on June 21, 1969 under Republic Act 5521, it serves students through its colleges and campuses. Its core values are Scholarship, Leadership, Character and Service.</p><p>Use the official portals for administrative inquiries, academic records, grade verification and enrollment guidelines.</p><div className="hb-links"><a href="https://bicol-u.edu.ph/" target="_blank" rel="noreferrer">Official BU website ↗</a><a href="https://ibu.bicol-u.edu.ph/" target="_blank" rel="noreferrer">iBU student portal ↗</a></div></section>
    <section className="hb-card" aria-labelledby="hb-disclaimer-title"><h2 id="hb-disclaimer-title">Academic disclaimer</h2><div className="hb-links"><button type="button" aria-expanded={isAllOpen} aria-controls="hb-disclaimer-clauses" onClick={() => setOpenClauses(isAllOpen ? new Set() : new Set(DISCLAIMER_CLAUSES.map((_, index) => index)))}>{isAllOpen ? 'Collapse all clauses' : 'Expand all clauses'}</button></div><div id="hb-disclaimer-clauses">{DISCLAIMER_CLAUSES.map(([title, paragraphs], index) => <details key={title} open={openClauses.has(index)}><summary onClick={event => { event.preventDefault(); toggleClause(index); }}>{title}</summary>{paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</details>)}</div></section>
    <section className="hb-card"><h2>Need official records or grade certification?</h2><p>Contact the Office of the University Registrar (OUR), your College Registrar, or use the official iBU student portal. This app’s estimates cannot replace certified records.</p><div className="hb-links"><a href="https://ibu.bicol-u.edu.ph/" target="_blank" rel="noreferrer">Open iBU portal ↗</a><a href="https://bicol-u.edu.ph/" target="_blank" rel="noreferrer">BU official website ↗</a></div><p className="hb-small">© 2026 BU GWA Calculator &amp; Academic Evaluator. All rights reserved. Created &amp; maintained by Allen Del Valle (BSIT, BU Polangui).</p></section>
  </>;
}
