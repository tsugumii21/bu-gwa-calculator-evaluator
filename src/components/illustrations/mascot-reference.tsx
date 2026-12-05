import calculatorLight from '../../assets/mascot-references/calculator-review-light.png';
import calculatorDark from '../../assets/mascot-references/calculator-study-night-monoline.png';
import footerLight from '../../assets/mascot-references/footer-books-light-approved.png';
import footerDark from '../../assets/mascot-references/footer-books-dark-black-limbs.png';
import simulatorLight from '../../assets/mascot-references/simulator-grade-planning-light-monoline.png';
import simulatorDark from '../../assets/mascot-references/simulator-grade-planning-dark-monoline.png';
import scholarshipLight from '../../assets/mascot-references/scholarship-light.svg';
import scholarshipDark from '../../assets/mascot-references/scholarship-dark.svg';
import handbookPoliciesLight from '../../assets/mascot-references/handbook-policies.svg';
import handbookPoliciesDark from '../../assets/mascot-references/handbook-policies-dark-calendar.png';
import handbookGuideLight from '../../assets/mascot-references/handbook-guide.svg';
import handbookGuideDark from '../../assets/mascot-references/handbook-guide-dark-black-limbs.png';
import handbookOverviewLight from '../../assets/mascot-references/handbook-overview-light.svg';
import handbookOverviewDark from '../../assets/mascot-references/handbook-overview-dark-black-limbs.png';
import handbookAboutLight from '../../assets/mascot-references/handbook-about.svg';
import handbookAboutDark from '../../assets/mascot-references/handbook-about-dark-black-limbs.png';
import resultsLatinSumma from '../../assets/mascot-references/results-latin-summa.svg';
import resultsLatinMagna from '../../assets/mascot-references/results-latin-magna-sash-medal.png';
import resultsLatinCumLaude from '../../assets/mascot-references/results-latin-cum-laude.svg';
import resultsDeanLight from '../../assets/mascot-references/results-dean-light-approved.png';
import resultsDeanDark from '../../assets/mascot-references/results-dean-dark-approved.png';
import resultsPresidentLight from '../../assets/mascot-references/results-president-light-approved.png';
import resultsPresidentDark from '../../assets/mascot-references/results-president-dark-approved.png';
import resultsSupportLight from '../../assets/mascot-references/results-support-light.svg';
import resultsSupportDark from '../../assets/mascot-references/results-support-dark-approved.png';
import gabayBuLight from '../../assets/mascot-references/gabay-bu-light.svg';
import gabayBuDark from '../../assets/mascot-references/gabay-bu-dark.svg';

const SCENES = {
  footer: [footerLight, footerDark],
  calculator: [calculatorLight, calculatorDark],
  simulator: [simulatorLight, simulatorDark],
  scholarship: [scholarshipLight, scholarshipDark],
  'handbook-policies': [handbookPoliciesLight, handbookPoliciesDark],
  'handbook-guide': [handbookGuideLight, handbookGuideDark],
  'handbook-overview': [handbookOverviewLight, handbookOverviewDark],
  'handbook-about': [handbookAboutLight, handbookAboutDark],
  'results-latin-summa': [resultsLatinSumma, resultsLatinSumma],
  'results-latin-magna': [resultsLatinMagna, resultsLatinMagna],
  'results-latin-cum-laude': [resultsLatinCumLaude, resultsLatinCumLaude],
  'results-dean': [resultsDeanLight, resultsDeanDark],
  'results-president': [resultsPresidentLight, resultsPresidentDark],
  'results-support': [resultsSupportLight, resultsSupportDark],
  'results-latin-support': [resultsSupportLight, resultsSupportLight],
  'gabay-bu': [gabayBuLight, gabayBuDark],
} as const;

/** Decorative artwork for the active theme. */
export function MascotReference({ scene, className }: { scene: keyof typeof SCENES; className: string }) {
  const [light, dark] = SCENES[scene];
  return (
    <div className={`mascot-reference ${className}`} data-mascot-scene={scene} aria-hidden="true">
      <img src={light} alt="" width={960} height={600} data-mascot-theme="light" />
      <img src={dark} alt="" width={960} height={600} data-mascot-theme="dark" />
    </div>
  );
}
