import { AppWindow, FileScan, Layers3 } from 'lucide-react';

import aboutArtwork from '../../assets/mascot-references/handbook-about-calculator-workbench.png';
import { StudentDuo } from '../illustrations/student-duo';
import { HANDBOOK_PDF } from './handbook-reference';

const STEPS = [
  ['Build your record', 'Add a semester or choose Scan COR (PDF), Scan Image, or Bulk Paste.', 'Imports add new terms. Review the detected rows before saving.'],
  ['Choose a calculation', 'Choose GWA for one semester or Latin Honors for your full saved record.', 'Expand a semester in Latin Honors to review its Midyear and Underloaded settings.'],
  ['Review your entries and compute', 'Enter grades and credit units. Leave missing grades blank and correct invalid entries before computing.', 'Find the result above your courses and in the result dialog. Edits require a new calculation.'],
  ['Explore a scenario', 'Use Simulator to see how future grades could affect your GWA.', 'Saved grades stay intact. Target averages are estimates.'],
  ['Check scholarship requirements', 'Choose a preset or enter criteria from your scholarship agreement.', 'Confirm which grading period and other renewal conditions apply with your scholarship office.'],
  ['Find help', 'Open the information button on any result card to see how to read it.', 'Verify BU Academic Guide answers against the Handbook.'],
] as const;

const TECH_STACK = [
  [AppWindow, 'App and state', ['React', 'TypeScript', 'Vite', 'Vitest', 'Zustand', 'Browser local storage']],
  [FileScan, 'Document tools', ['PDF.js', 'Tesseract.js', 'Canvas']],
  [Layers3, 'Interface', ['CSS custom properties', 'Lottie React', 'Lucide React']],
] as const;

/** Current workflow guide without fake controls or sample student records. */
export function HandbookGuide() {
  return <section className="hb-card"><h2>Calculator and planning guide</h2><ol className="hb-steps">{STEPS.map(([title, action, detail]) => <li key={title}><div><h3>{title}</h3><p>{action}</p><p className="hb-step-detail">{detail}</p></div></li>)}</ol><p className="hb-note">Use Clear All to remove saved records. The calculator asks you to confirm first.</p></section>;
}

/** Independent project identity, processing boundaries and preserved authorship. */
export function HandbookAbout() {
  return <>
    <section className="hb-card hb-about-intro">
      <div>
        <h2>About the project</h2>
        <p>BU GWA Calculator &amp; Academic Evaluator is a student-built workspace for Bueño students. Use it to organize your grades, see how credit units affect your GWA, and explore what you might need next semester.</p>
        <p>It is an independent project. Bicol University does not operate or endorse it. Official grades, recognition, and scholarship decisions come from the University and relevant scholarship offices.</p>
      </div>
      <img className="hb-about-art hb-about-workbench" src={aboutArtwork} width={1536} height={1024} alt="" decoding="async"/>
    </section>
    <section className="hb-card">
      <h2>Your information and processing</h2>
      <dl className="hb-definitions hb-about-data">
        <div><dt>Saved grades and preferences</dt><dd>Stored in this browser using local storage. Clearing browser site data can remove them.</dd></div>
        <div><dt>COR PDFs</dt><dd>Parsed in the browser using PDF.js. Review the staged courses before saving them.</dd></div>
        <div><dt>Images and screenshots</dt><dd>Tesseract processes images in this browser. It may download its OCR engine and language data.</dd></div>
        <div><dt>Guide questions</dt><dd>Grade review runs locally. Eligible questions may go to the site’s lookup endpoint. When online lookup is configured, Google Gemini may receive approved Handbook keywords and excerpts to choose an entry.</dd></div>
      </dl>
    </section>
    <section className="hb-card"><h2>Creator</h2><p><strong>Allen&nbsp;Del&nbsp;Valle</strong> created and maintains the calculator. He is a BSIT student at BU Polangui.</p><div className="hb-links"><a href="https://github.com/tsugumii21" target="_blank" rel="noreferrer">GitHub profile ↗</a></div></section>
    <AboutTechStack/>
    <section className="hb-card hb-about-intro">
      <div>
        <h2>University and handbook resources</h2>
        <div className="hb-links">
          <a href="https://bicol-u.edu.ph/" target="_blank" rel="noreferrer">Official BU website ↗</a>
          <a href="https://ibu.bicol-u.edu.ph/" target="_blank" rel="noreferrer">iBU student portal ↗</a>
          <a href={HANDBOOK_PDF} target="_blank" rel="noreferrer">Student Handbook PDF ↗</a>
        </div>
        <p className="hb-small">The 2019 reprint carries a 2015 copyright. It credits Earl Epson L. Recamunda for the cover photo and layout and names AMS Printing Press and J&amp;E Printing Press.</p>
      </div>
      <div className="hb-about-art hb-about-resources"><StudentDuo/></div>
    </section>
  </>;
}

function AboutTechStack() {
  return <section className="hb-card" aria-labelledby="hb-stack-title">
    <h2 id="hb-stack-title">Built with</h2>
    <div className="hb-stack-grid">
      {TECH_STACK.map(([Icon, group, technologies]) => <section className="hb-stack-group" key={group}>
        <h3><Icon size={20} aria-hidden="true"/> {group}</h3>
        <ul role="list">{technologies.map(technology => <li key={technology}>{technology}</li>)}</ul>
      </section>)}
    </div>
    <h3>Project capabilities</h3>
    <ul className="hb-capability-list">
      <li>Weighted GWA, term recognition estimates, and course-load and deficiency indicators.</li>
      <li>Grade imports, OCR, and optional curriculum targets.</li>
      <li>Hypothetical grade plans, academic trends, and editable scholarship checks.</li>
      <li>Handbook summaries and BU Academic Guide.</li>
    </ul>
    <p className="hb-small">© 2026 BU GWA Calculator &amp; Academic Evaluator. Created &amp; maintained by Allen&nbsp;Del&nbsp;Valle.</p>
  </section>;
}
