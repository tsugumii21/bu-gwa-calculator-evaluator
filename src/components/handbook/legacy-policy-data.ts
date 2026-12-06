export const HANDBOOK_SOURCE = 'https://bicol-u.edu.ph/wp-content/uploads/2024/05/492555631-BU-Student-Handbook.pdf';
export const UNIVERSITY_CODE_HONORS = 'https://bicol-u.edu.ph/wp-content/uploads/2023/07/BU-Code-of-2016-FINAL-Dec.-2016with-cover-by-Earl.pdf#page=62';
export const UNIVERSITY_REGISTRAR = 'https://bicol-u.edu.ph/university-and-college-registrars/';

/** Exact passing-grade equivalents from printed p. 18 of the 2019 handbook. */
export const PASSING_GRADE_EQUIVALENTS = [
  ['1.0', '99–100%'],
  ['1.1', '98%'],
  ['1.2', '97%'],
  ['1.3', '96%'],
  ['1.4', '95%'],
  ['1.5', '94%'],
  ['1.6', '93%'],
  ['1.7', '92%'],
  ['1.8', '91%'],
  ['1.9', '90%'],
  ['2.0', '89%'],
  ['2.1', '88%'],
  ['2.2', '87%'],
  ['2.3', '86%'],
  ['2.4', '85%'],
  ['2.5', '84%'],
  ['2.6', '82–83%'],
  ['2.7', '80–81%'],
  ['2.8', '78–79%'],
  ['2.9', '76–77%'],
  ['3.0', '75%'],
] as const;

/** Grouped policy summaries from the 2019 handbook with app behavior labeled in the reading copy. */
export const LEGACY_POLICY_TABLES = [
  {
    "headers": [
      "Grade Rating",
      "Adjectival Rating",
      "Percentage Equivalent",
      "Academic Status"
    ],
    "rows": [
      [
        "1.0 – 1.4",
        "Outstanding",
        "95 – 100%",
        "Passed • recognition requires full record review"
      ],
      [
        "1.5 – 1.7",
        "Superior",
        "92 – 94%",
        "Passed • recognition requires full record review"
      ],
      [
        "1.8 – 2.5",
        "Very Satisfactory",
        "84 – 91%",
        "Passed • PL/DL subject cap is 2.4; 2.5 excludes both"
      ],
      [
        "2.6 – 2.8",
        "Satisfactory",
        "78 – 83%",
        "Passed"
      ],
      [
        "2.9 – 3.0",
        "Fair / Average",
        "75 – 77%",
        "Passed (3.00 Passing Mark)"
      ],
      [
        "3.1 – 4.0",
        "Poor / Conditional",
        "Below 75",
        "Conditional midterm rating"
      ],
      [
        "5.0",
        "Failure",
        "Unspecified",
        "Lowest final rating"
      ],
      [
        "INC",
        "Incomplete",
        "Unspecified",
        "One school year to complete"
      ],
      [
        "DRP",
        "Dropped",
        "Unspecified",
        "Officially dropped"
      ]
    ]
  },
  {
    "headers": [
      "Honor Level",
      "Semester GWA Range",
      "Individual Grade Cap"
    ],
    "rows": [
      [
        "President's Lister (PL)",
        "1.0000 ≤ GWA ≤ 1.4500",
        "No numeric subject grade above 2.40"
      ],
      [
        "Dean's Lister (DL)",
        "1.4500 < GWA ≤ 1.7500",
        "No numeric subject grade above 2.40"
      ]
    ]
  },
  {
    "headers": [
      "Honor Level",
      "Cumulative GWA Range",
      "Key Handbook Requirements"
    ],
    "rows": [
      [
        "Summa Cum Laude",
        "1.0000 ≤ GWA ≤ 1.2500",
        "No subject grade above 3.00; curriculum completion, prescribed regular loads and applicable residency verified by the University"
      ],
      [
        "Magna Cum Laude",
        "1.2500 < GWA ≤ 1.4500",
        "No subject grade above 3.00; curriculum completion, prescribed regular loads and applicable residency verified by the University"
      ],
      [
        "Cum Laude",
        "1.4500 < GWA ≤ 1.7500",
        "No subject grade above 3.00; curriculum completion, prescribed regular loads and applicable residency verified by the University"
      ]
    ]
  }
] as const;

export const LEGACY_POLICY_ARTICLES = [
  [
    "Grading System & GWA Math",
    "Grading System, printed p. 18 / PDF p. 28; Graduation with Honors, printed p. 20 / PDF p. 30",
    "The passing scale runs from 1.0 through 3.0 in tenths. The handbook lists 3.1–4.0 as a conditional midterm rating and 5.0 as final failure. The calculator weights entered numeric grades by positive credit units, excludes INC and DRP, and displays the average to four decimal places."
  ],
  [
    "Regular Curriculum Load & Underload",
    "Academic Load, printed pp. 10–11 / PDF pp. 20–21; Graduation with Honors, printed p. 21 / PDF p. 31",
    "Regular load follows the curriculum for the student's program and term. The handbook disqualifies underloaded candidates from graduation honors. Confirm the effect of any approved load changes with the college."
  ],
  [
    "President's & Dean's Lister Honors",
    "Academic Distinctions, printed p. 32 / PDF p. 42",
    "The handbook lists PL and DL for non-graduating students. PL runs from 1.00 through 1.45, and DL runs from above 1.45 through 1.75. Both allow 2.40 as the worst subject grade. The calculator estimates recognition for regular semesters using entered grades and the underload flag."
  ],
  [
    "BU Scholarship Renewal",
    "Scholarships and Financial Assistance, printed p. 31 / PDF p. 41",
    "BU scholarship renewal is assessed each semester. General conditions include carrying the regular load and receiving no failing or incomplete marks. The specific award can have additional requirements. The Scholarship tool checks the criteria and saved grades you enter, while your scholarship office confirms the terms of your award."
  ],
  [
    "Latin Graduation Honors",
    "Graduation with Honors, printed pp. 20–21 / PDF pp. 30–31",
    "The GWA ceilings are 1.25 for Summa, 1.45 for Magna, and 1.75 for Cum Laude. Graduation honors require curriculum completion, prescribed regular loads, applicable residence and no subject grade numerically above 3.0."
  ],
  [
    "With Academic Distinction",
    "Graduation with Honors, printed p. 21 / PDF p. 31",
    "The handbook describes this graduation award for candidates who meet the honors GWA but fall short of other Latin honors requirements. Its criteria include grades and credits earned toward the degree, no subject grade worse than 3.0, compliance with transfer and curriculum sequencing rules, at least 75% of prescribed units completed at BU, and residence during at least the six terms immediately before graduation."
  ],
  [
    "Incomplete (INC) Removal Timeline",
    "The Grade of Incomplete, printed p. 20 / PDF p. 30",
    "Students have one school year to complete the course. The handbook excludes INC from GWA until it is resolved. The College Registrar converts an overdue INC to a failing grade on the professor’s written instruction. If the professor cannot be contacted, the Dean may decide in consultation with the Department Chair."
  ],
  [
    "Official and Unofficial Drops",
    "Dropping of Subjects, printed pp. 13–14 / PDF pp. 23–24",
    "The handbook requires approval for an official drop. It specifies a final grade of 5.0 for an unofficial drop after midterm grades have been given. The calculator excludes entries marked DRP from the numeric average. An official drop can still reduce your enrolled load."
  ],
  [
    "Maximum Residency Rule (MRR)",
    "Section III, Maximum Residence Rule, printed p. 17 / PDF p. 27",
    "Maximum undergraduate residence is the prescribed program duration plus one year. For example, a four-year program allows five years of actual residence under this rule. Confirm any applicable exception with the University."
  ]
] as const;
