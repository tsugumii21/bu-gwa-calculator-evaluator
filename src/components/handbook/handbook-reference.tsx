import { useState } from 'react';
import { HANDBOOK_SOURCE, LEGACY_POLICY_ARTICLES as REFERENCES, UNIVERSITY_REGISTRAR } from './legacy-policy-data';
import { LegacyPolicySections } from './legacy-policy-sections';
import { TermPolicyDialog } from '../modals/term-policy-dialog';

export const HANDBOOK_PDF = 'BU-Student-Handbook.pdf';


/** Indexed reading material separates existing summaries from verified source documents. */
export function HandbookReference() {
  const [policy, setPolicy] = useState<'midyear' | 'underload' | null>(null);
  return <>
    <section className="hb-source" aria-labelledby="hb-source-title"><h2 id="hb-source-title">Bicol University Student Handbook</h2><p>Reprinted Version 2019 · copyright 2015</p><div className="hb-links"><a className="hb-primary" href={HANDBOOK_PDF} target="_blank" rel="noreferrer">Read handbook PDF ↗</a><a href={HANDBOOK_SOURCE} target="_blank" rel="noreferrer">University source ↗</a></div><p className="hb-small">The summaries cover selected rules on grading, recognition, and course load. Citations list both the printed page and the PDF viewer page.</p></section>
    <nav className="hb-section-index" aria-label="Policy sections"><a href="#hb-grades">Grade ratings</a><a href="#hb-honors">Semester honors</a><a href="#hb-latin">Latin honors</a><a href="#hb-terms">Midyear &amp; underload</a><a href="#hb-articles">Article index</a><a href="#hb-review">Review notes</a></nav>
    <LegacyPolicySections onOpenPolicy={setPolicy}/>
    <section className="hb-card" id="hb-articles"><h2>Handbook article index</h2><p>Open a topic to read its summary and source.</p>{REFERENCES.map(([title, reference, content]) => <details key={title}><summary>{title}<span>{reference}</span></summary><p>{content}</p></details>)}</section>
    <section className="hb-card hb-review" id="hb-review">
      <h2>Confirm your official requirements</h2>
      <p>Check your prescribed load with your college and verify degree credits, residence, and honors with the University Registrar. The calculator’s curriculum targets are for tracking the record you entered.</p>
      <div className="hb-links"><a href={UNIVERSITY_REGISTRAR} target="_blank" rel="noreferrer">University and College Registrars ↗</a></div>
    </section>
    <TermPolicyDialog kind={policy ?? 'midyear'} isOpen={policy !== null} onClose={() => setPolicy(null)}/>
  </>;
}
