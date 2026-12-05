const LIMB_INK = '#000';
const CHART_INK = '#202124';

export function StudentDuo() {
  return <svg className="rd-duo" viewBox="0 0 380 250" aria-hidden="true" focusable="false">
    <ellipse cx="190" cy="224" rx="155" ry="14" fill="#f4deab"/>
    <g fill="none" stroke={LIMB_INK} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <path d="m100 169-15 45-18 2m62-49 3 48 17 2m111-51-6 50-17 2m43-53 16 48 18 2M65 110Q34 130 29 163M145 90q32-15 45-57M235 90q-29-16-45-57M300 122q28 10 35 44"/>
    </g>
    <g fill={LIMB_INK}><circle cx="29" cy="163" r="4"/><circle cx="190" cy="33" r="4"/><circle cx="335" cy="166" r="4"/></g>
    <rect x="61" y="60" width="115" height="115" rx="20" fill="#3975F6" transform="rotate(-12 114 117)"/>
    <circle cx="265" cy="118" r="60" fill="#FF8046"/>
    <g fill="#142044"><ellipse cx="100" cy="109" rx="3" ry="5"/><ellipse cx="121" cy="105" rx="3" ry="5"/><ellipse cx="252" cy="107" rx="3" ry="5"/><ellipse cx="274" cy="110" rx="3" ry="5"/></g>
    <g fill="none" stroke="#142044" strokeWidth="4" strokeLinecap="round"><path d="M104 125q10 10 19-3M252 126q10 11 20 0"/></g>
    <g stroke="#FFD45C" strokeWidth="4" strokeLinecap="round"><path d="m176 22-6-12m22 10 1-15m12 21 10-10"/></g>
    <rect x="144" y="157" width="99" height="68" rx="6" fill="#fff" stroke={CHART_INK} strokeWidth="3"/>
    <path d="m159 211 20-20 17 8 30-27m-11 0h11v11" fill="none" stroke={CHART_INK} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="m36 42 4 11 12 4-12 4-4 11-4-11-12-4 12-4Z" fill="#3975F6"/>
    <path d="m339 191 3 9 9 3-9 3-3 9-3-9-9-3 9-3Z" fill="#FFD45C"/>
  </svg>;
}
