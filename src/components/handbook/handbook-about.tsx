import { StudentDuo } from '../illustrations/student-duo';
import { HANDBOOK_PDF } from './handbook-reference';

const STEPS = [
  ['Build your record', 'Add a semester or choose Scan COR (PDF), Scan Image, or Bulk Paste.', 'Imports add new terms. Review the detected rows before saving.'],
  ['Choose a calculation', 'Choose GWA for one semester or Latin Honors for your full saved record.', 'Expand a semester in Latin Honors to review its Midyear and Underloaded settings.'],
  ['Review your entries and compute', 'Enter grades and credit units. Leave missing grades blank and correct invalid entries before computing.', 'Find the result above your courses and in the result dialog. Edits require a new calculation.'],
  ['Explore a scenario', 'Use Simulator to see how future grades could affect your GWA.', 'Saved grades stay intact. Target averages are estimates.'],
  ['Check scholarship requirements', 'Choose a preset or enter criteria from your scholarship agreement.', 'Confirm additional retention conditions with your scholarship office.'],
  ['Find help', 'Open the information button on any result card to see how to read it.', 'Verify BU Academic Guide answers against the Handbook.'],
] as const;

/** Current workflow guide without fake controls or sample student records. */
export function HandbookGuide() {
  return <section className="hb-card"><h2>Calculator and planning guide</h2><ol className="hb-steps">{STEPS.map(([title, action, detail]) => <li key={title}><div><h3>{title}</h3><p>{action}</p><p className="hb-step-detail">{detail}</p></div></li>)}</ol><p className="hb-note">Use Clear All to remove saved records. The calculator asks you to confirm first.</p></section>;
}

/** Independent project identity, processing boundaries and preserved authorship. */
export function HandbookAbout() {
  return <>
    <section className="hb-card hb-about-intro"><div><h2>About the project</h2><p>BU GWA Calculator &amp; Academic Evaluator is an independent student project for weighted GWA calculations, semester recognition estimates, Latin honor brackets, imports and academic planning.</p><p>It is not affiliated with or endorsed by Bicol University. Official grades, recognition, scholarship decisions and exceptions remain with the University and relevant scholarship office.</p></div><StudentDuo/></section>
    <section className="hb-card"><h2>Your information and processing</h2><dl className="hb-definitions"><div><dt>Saved grades and preferences</dt><dd>Stored in this browser using local storage. Clearing browser site data can remove them.</dd></div><div><dt>COR PDFs</dt><dd>Parsed in the browser using PDF.js. Review the staged courses before saving them.</dd></div><div><dt>Images and screenshots</dt><dd>Tesseract processes images in this browser. It may download its OCR engine and language data.</dd></div><div><dt>Guide questions</dt><dd>BU Academic Guide reviews grades locally. The optional online guide sends Google Gemini Handbook topic keywords and relevant excerpts to help choose an entry.</dd></div></dl><p className="hb-note">Review imports and AI responses. The app does not certify academic records, eligibility or legal compliance. Outputs are personal planning aids and must not be presented as official transcripts or registration documents.</p></section>
    <section className="hb-card"><h2>Creator</h2><p><strong>Allen Del Valle</strong> created and maintains the calculator. He is a BSIT student at BU Polangui.</p><div className="hb-links"><a href="https://github.com/tsugumii21" target="_blank" rel="noreferrer">GitHub profile ↗</a></div></section>
    <section className="hb-card"><h2>Built with</h2><p>React, TypeScript, Vite, Vitest, Zustand and browser local storage; PDF.js, Tesseract.js and Canvas for document tools; CSS custom properties, Lottie React and Lucide React for the interface.</p><h3>Project capabilities</h3><p>Weighted GWA, imports and OCR, term recognition estimates, milestone tracking, explicit underload and deficiency flags, hypothetical grade allocation, academic trends, editable scholarship checks and handbook guidance from BU Academic Guide.</p><p className="hb-small">© 2026 BU GWA Calculator &amp; Academic Evaluator. Created &amp; maintained by Allen Del Valle.</p></section>
    <section className="hb-card"><h2>University and handbook resources</h2><div className="hb-links"><a href="https://bicol-u.edu.ph/" target="_blank" rel="noreferrer">Official BU website ↗</a><a href="https://ibu.bicol-u.edu.ph/" target="_blank" rel="noreferrer">iBU student portal ↗</a><a href={HANDBOOK_PDF} target="_blank" rel="noreferrer">Student Handbook PDF ↗</a></div><p className="hb-small">Handbook Reprinted Version 2019; copyright 2015. Cover photo and layout credit: Earl Epson L. Recamunda. The copyright page names AMS Printing Press and J&amp;E Printing Press.</p></section>
  </>;
}
