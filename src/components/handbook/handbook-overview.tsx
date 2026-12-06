import { useState } from 'react';
import { BookOpen, Calculator, ChartNoAxesCombined, FileInput, GraduationCap, MessageCircle, ShieldAlert } from 'lucide-react';

import { HANDBOOK_PDF } from './handbook-reference';
import { UNIVERSITY_REGISTRAR } from './legacy-policy-data';

const TOOLS = [
  [Calculator, 'Calculator',
    'Use GWA for one semester. It weights numeric grades by credit units, so a three-unit course contributes three times as much as a one-unit course. The result also shows estimated semester recognition, academic standing, and recorded units.',
    'Use Latin Honors for your full saved record, including Midyear. It shows your cumulative GWA bracket and any issues that need review. Optional curriculum targets help you track the terms and units you’ve entered. Bicol University verifies degree completion and graduation honors.'],
  [FileInput, 'Grade imports',
    'Use Scan COR (PDF) to read a Certificate of Registration, Scan Image to read a photo or screenshot through optical character recognition (OCR), or Bulk Paste to enter several course rows from copied text.',
    'Compare the preview with the original before saving. Scan quality, layout, and formatting can affect what the app reads. Correct course names, grades, and units, and leave grades you haven’t received pending.'],
  [ChartNoAxesCombined, 'Simulator',
    'Explore a possible next semester or the rest of your degree. Enter an expected average or model future grades course by course to see how they could affect your cumulative GWA.',
    'If you have a GWA target, work backward to estimate the average you would need across your future units. The result depends on your assumptions. Your saved grades and recorded history remain separate from the scenario.'],
  [GraduationCap, 'Scholarship',
    'Compare the cumulative GWA across your saved semesters and your individual course grades with the limits you enter. Optional checks flag unresolved incomplete grades (INC) and conditional or failing marks.',
    'Use a preset as a starting point and compare its values with your current agreement. If renewal depends on a particular semester, prescribed load, or conditions outside your grades, confirm how your provider applies those requirements.'],
  [BookOpen, 'Handbook',
    'Look up grade equivalents, semester recognition and graduation honors thresholds, Midyear loads, and procedures for incomplete grades and withdrawals. The summaries cite printed and PDF page numbers in the 2019 Bicol University Student Handbook.',
    'Use the citations to read the source in context. Your college or registrar can confirm whether a newer policy, program rule, or approved exception applies to you.'],
  [MessageCircle, 'Academic Guide',
    'Ask how a site feature works or look up a supported Handbook topic. Review my grades uses the record saved in this browser to help you interpret your entries.',
    'The guide can explain a rule or point you to a reference. Check the cited passage and ask the relevant office when your question depends on an official decision or an individual exception.'],
] as const;

const DISCLAIMER_CLAUSES = [
  ['Independence from Bicol University', [
    'Allen Del Valle created and maintains this independent, non-commercial student project to help Bueño students understand their grades, organize their course records, and plan future semesters.',
    'The project is not affiliated with Bicol University, its colleges or campuses, any student organization, any scholarship provider, or any other organization. Bicol University and its Board of Regents do not operate, authorize, sponsor, or endorse the website, calculator, or Academic Guide.',
    'The site mentions Bicol University and its campuses to identify the students it serves and cite the academic policies it discusses. Links to university pages are provided for reference. They do not indicate a partnership, approval, or access to university records.',
  ]],
  ['Who certifies grades and honors', [
    'Bicol University evaluates grades, academic standing, and graduation honors through its authorized offices and committees. Its official evaluation can include enrollment history, prescribed course loads, credited subjects, and other records the calculator cannot verify.',
    'Use iBU to view grades published by Bicol University. Ask the University Registrar or your College Registrar for certified records and official interpretations. Your scholarship provider or its administering office decides eligibility, retention, renewal, and exceptions for your award.',
  ]],
  ['Acceptable use of results', [
    'Use calculator results to check your entries, explore possible outcomes, or prepare questions for an adviser. If you share a result, identify it as an unofficial estimate based on grades and units you entered.',
    'Do not submit screenshots, imported course data, chat answers, or calculated results as an official transcript, certified Certificate of Registration, grade certification, or proof of honors or scholarship eligibility. Request the required document from the issuing office.',
  ]],
  ['Limits of your estimate', [
    'Each estimate depends on the grades, credit units, and terms available in your saved record. An incomplete grade, a misread unit count, or a course your college excludes from the degree can change the result. Rounding can also matter when an average is close to an honors cutoff.',
    'The policy summaries use the 2019 Bicol University Student Handbook. Later issuances, degree requirements, and approved exceptions can affect how a rule applies to you. Before making an enrollment, graduation, or scholarship decision, verify your course load, credited subjects, residence, and applicable rules with your college or registrar.',
  ]],
  ['Privacy and data processing', [
    'Your grades and preferences are saved in the browser you use. The app has no connection to your iBU account and does not sync your saved record across browsers or devices. Clear All removes saved Calculator entries after confirmation. Clearing the site’s storage can also erase your saved record.',
    'Registration PDFs and scanned images are read in your browser. Image scanning may connect to download the recognition engine and language files. Check the extracted rows against the original before relying on the result.',
    'Review my grades reads your saved grades in the browser. When online lookup is configured, eligible Handbook questions may go to the website’s lookup service. That service may send approved topic keywords and relevant Handbook excerpts to Google Gemini to help select an entry. Leave personal grades, student IDs, registration documents, and portal credentials out of chat.',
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
    <section className="hb-card hb-disclaimer" aria-labelledby="hb-disclaimer-title">
      <h2 id="hb-disclaimer-title"><ShieldAlert size={24} aria-hidden="true"/> Academic disclaimer</h2>
      <p className="hb-note"><strong>An independent tool for Bueño students.</strong> This project has no affiliation with Bicol University or any other organization. Use its results for personal planning. Official university records and scholarship decisions determine your academic standing, honors, and eligibility.</p>
      <div className="hb-links"><button type="button" aria-expanded={isAllOpen} aria-controls="hb-disclaimer-clauses" onClick={() => setOpenClauses(isAllOpen ? new Set() : new Set(DISCLAIMER_CLAUSES.map((_, index) => index)))}>{isAllOpen ? 'Collapse all clauses' : 'Expand all clauses'}</button></div>
      <div id="hb-disclaimer-clauses">{DISCLAIMER_CLAUSES.map(([title, paragraphs], index) => <details key={title} open={openClauses.has(index)}><summary onClick={event => { event.preventDefault(); toggleClause(index); }}>{title}</summary>{paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</details>)}</div>
    </section>
    <WebsiteTools/>
    <section className="hb-card">
      <h2>About Bicol University</h2>
      <p>Bicol University is a state university in the Bicol Region, Philippines. Established on June 21, 1969 under Republic Act 5521, it serves students through its colleges and campuses. Its core values are Scholarship, Leadership, Character, and Service.</p>
      <p>Use the official Bicol University website for announcements, academic policies, and office contacts. Use the iBU student portal to view the academic information that Bicol University makes available to you.</p>
      <div className="hb-links"><a href="https://bicol-u.edu.ph/" target="_blank" rel="noreferrer">Official Bicol University website ↗</a><a href="https://ibu.bicol-u.edu.ph/" target="_blank" rel="noreferrer">iBU student portal ↗</a></div>
    </section>
    <section className="hb-card">
      <h2>Need official records or grade certification?</h2>
      <p>Contact the Office of the University Registrar or your College Registrar for certified grades, transcript requests, and questions about your official record. Ask which documents and procedures apply to your request.</p>
      <div className="hb-links"><a href="https://ibu.bicol-u.edu.ph/" target="_blank" rel="noreferrer">Open iBU portal ↗</a><a href={UNIVERSITY_REGISTRAR} target="_blank" rel="noreferrer">University and College Registrars ↗</a></div>
      <p className="hb-small">© 2026 GWA Calculator &amp; Academic Evaluator. All rights reserved. Created and maintained by Allen&nbsp;Del&nbsp;Valle (BSIT, Bicol University Polangui).</p>
    </section>
  </>;
}

function WebsiteTools() {
  return <section className="hb-card" aria-labelledby="hb-tools-title">
    <h2 id="hb-tools-title">Tools on this site</h2>
    <div className="hb-tool-grid">
      {TOOLS.map(([Icon, name, ...details]) => (
        <div className="hb-tool" key={name}>
          <Icon size={22} aria-hidden="true"/>
          <div>
            <h3>{name}</h3>
            {details.map(detail => <p key={detail}>{detail}</p>)}
          </div>
        </div>
      ))}
    </div>
    <div className="hb-tool-accordion">
      {TOOLS.map(([Icon, name, ...details]) => (
        <details key={name} name="overview-tools">
          <summary><Icon size={18} aria-hidden="true"/> {name}</summary>
          {details.map(detail => <p key={detail}>{detail}</p>)}
        </details>
      ))}
    </div>
    <div className="hb-links"><a className="hb-primary" href={HANDBOOK_PDF} download="BU-Student-Handbook.pdf">Download Student Handbook PDF</a></div>
  </section>;
}
