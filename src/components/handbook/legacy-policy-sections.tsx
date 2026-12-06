import { HANDBOOK_SOURCE, LEGACY_POLICY_TABLES, PASSING_GRADE_EQUIVALENTS, UNIVERSITY_CODE_HONORS } from './legacy-policy-data';

/** Verified handbook policy data rendered with the current reader's semantic tables and cards. */
export function LegacyPolicySections({ onOpenPolicy }: { onOpenPolicy: (kind: 'midyear' | 'underload') => void }) {
  return <>
    <section className="hb-card" id="hb-grades">
      <h2>Grade ratings</h2>
      <p className="hb-citation">Bicol University Student Handbook: Grading System, printed p. 18 / PDF p. 28 · BOR Res. 89 s. 2006</p>
      <PolicyTable index={0} caption="Grade ratings, percentage equivalents, and descriptions"/>
      <PassingGradeDetails/>
      <p className="hb-note">Use final course grades for GWA. The handbook lists 3.1–4.0 as conditional midterm ratings. The calculator accepts 4.0 as a conditional entry. If 4.0 appears on an official record, check which grading period it represents before including it.</p>
    </section>
    <section className="hb-card" id="hb-honors">
      <h2>Semester honors (PL &amp; DL)</h2>
      <p className="hb-citation">Bicol University Student Handbook: Academic Distinctions, printed p. 32 / PDF p. 42</p>
      <p>The handbook lists these distinctions for non-graduating students.</p>
      <PolicyTable index={1} caption="President’s Lister and Dean’s Lister criteria"/>
      <p className="hb-note">The calculator estimates recognition for regular semesters. It checks entered grades and your Underloaded Term flag. BU scholarship renewal has its own requirements, including regular load and no failing or incomplete marks, on printed page 31.</p>
    </section>
    <section className="hb-card" id="hb-latin">
      <h2>Latin honors</h2>
      <p className="hb-citation">Bicol University Student Handbook: Graduation with Honors, printed pp. 20–21 / PDF pp. 30–31 · BOR Res. 89 s. 2006</p>
      <PolicyTable index={2} caption="Degree-wide graduation honors criteria"/>
      <details>
        <summary>How rounding can change a bracket</summary>
        <p>The 2019 Student Handbook specifies a unit-weighted average computed to four decimal places. The 2016 University Code describes rounding the graduation honors average to two decimal places.</p>
        <p>The calculator displays four decimals and compares the full computed value. An average of 1.45004 can display as 1.4500 and fall in the Cum Laude range because the full value exceeds 1.45. Ask the University Registrar which procedure applies to your record.</p>
        <div className="hb-links">
          <a href={`${HANDBOOK_SOURCE}#page=30`} target="_blank" rel="noreferrer">2019 Handbook ↗</a>
          <a href={UNIVERSITY_CODE_HONORS} target="_blank" rel="noreferrer">2016 University Code ↗</a>
        </div>
      </details>
    </section>
    <section className="hb-card" id="hb-terms"><h2>Midyear and underload</h2><p className="hb-citation">Bicol University Student Handbook: Academic Load, printed pp. 10–11 / PDF pp. 20–21; Graduation with Honors and Academic Distinctions, printed pp. 21, 32 / PDF pp. 31, 42</p>
      <details open><summary>How Midyear counts toward GWA</summary><p>The calculator includes final numeric Midyear grades with positive credit units in cumulative GWA. It applies the same unit weighting across all terms.</p></details>
      <details><summary>Midyear load and semester recognition</summary><p>The handbook sets the regular summer load at nine units or the curriculum-prescribed load. In justified cases the Dean or Director may approve a higher load of up to 12 units.</p><p>The calculator shows PL/DL estimates for regular semesters. The handbook’s Academic Distinctions clause is silent on Midyear, so check official recognition for that term with your college.</p></details>
      <details><summary>Load and graduation honors<span>The curriculum determines regular load</span></summary><p>A midyear label or a small unit total alone cannot establish underloading or guarantee eligibility. Compare the actual course load with your prescribed curriculum when setting the underload flag. The University must verify graduation requirements and any applicable ruling.</p></details>
      <div className="hb-links"><button onClick={() => onOpenPolicy('midyear')}>Midyear explanation</button><button onClick={() => onOpenPolicy('underload')}>Underload explanation</button></div>
    </section>
  </>;
}

function PassingGradeDetails() {
  return <details>
    <summary>Exact percentage by grade</summary>
    <div className="hb-table-scroll">
      <table>
        <caption>Passing-grade equivalents from the 2019 handbook</caption>
        <thead><tr><th scope="col">Grade</th><th scope="col">Percentage</th></tr></thead>
        <tbody>{PASSING_GRADE_EQUIVALENTS.map(([grade, percentage]) => (
          <tr key={grade}><th scope="row">{grade}</th><td>{percentage}</td></tr>
        ))}</tbody>
      </table>
    </div>
  </details>;
}

function PolicyTable({ index, caption }: { index: number; caption: string }) {
  const table = LEGACY_POLICY_TABLES[index];
  return <>
    <div className="hb-table-scroll hb-legacy-table" tabIndex={0} role="region" aria-label={caption}>
      <table>
        <caption>{caption}</caption>
        <thead><tr>{table.headers.map(header => <th scope="col" key={header}>{header}</th>)}</tr></thead>
        <tbody>{table.rows.map(([title, ...values]) => (
          <tr key={title}>
            <th scope="row">{title}</th>
            {values.map((value, column) => <td key={table.headers[column + 1]}>{value}</td>)}
          </tr>
        ))}</tbody>
      </table>
    </div>
    <div className="hb-policy-mobile">
      <p className="hb-policy-caption">{caption}</p>
      <ul className="hb-policy-list" role="list">
        {table.rows.map(([title, ...values]) => (
          <li key={title}>
            <h3>{title}</h3>
            <dl>{values.map((value, column) => (
              <div key={table.headers[column + 1]}>
                <dt>{table.headers[column + 1]}</dt>
                <dd>{value}</dd>
              </div>
            ))}</dl>
          </li>
        ))}
      </ul>
    </div>
  </>;
}
