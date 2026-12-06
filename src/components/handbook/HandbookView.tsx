import { HandbookOverview } from './handbook-overview';
import { MascotReference } from '../illustrations/mascot-reference';
import { useRef, useState } from 'react';
import { useAppStore } from '../../store';
import { HandbookReference } from './handbook-reference';
import { HandbookGuide, HandbookAbout } from './handbook-about';

const SECTIONS = { policies: 'Academic Policies & Midyear', guide: 'How to use', overview: 'Overview & disclaimer', about: 'About & developer' } as const;
type Section = keyof typeof SECTIONS;
const COMPACT_SECTION_LABELS: Record<Section, string> = {
  policies: 'Policies',
  guide: 'How to use',
  overview: 'Overview',
  about: 'About',
};
const SECTION_INTROS: Record<Section, string> = {
  policies: 'Look up grade ratings, honors criteria, and Midyear course loads.',
  guide: 'Build your record, calculate your grades, and plan future semesters.',
  overview: 'See what the calculator can tell you and when to contact the University.',
  about: 'Learn who built the calculator and how it handles your information.',
};

/** Indexed handbook reader with current workflows and independent project credits. */
export function HandbookView() {
  const activeTab = useAppStore(state => state.activeTab);
  const [section, setSection] = useState<Section>(activeTab === 'about' ? 'about' : activeTab === 'guide' ? 'guide' : 'policies');
  const panel = useRef<HTMLDivElement>(null);
  const selectSection = (next: Section) => {
    setSection(next);
    panel.current?.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: 'instant' });
  };
  return <div className="v2-handbook tab-pane active" id="tab-handbook">
    <header className="hb-heading hb-heading-with-scene">
      <span className="hb-eyebrow">Handbook</span>
      <h1>{SECTIONS[section]}</h1>
      <MascotReference scene={`handbook-${section}`} className="handbook-scene" />
      <p>{SECTION_INTROS[section]}</p>
    </header>
    <nav className="hb-navigation" aria-label="Handbook navigation">
      {(Object.keys(SECTIONS) as Section[]).map(key => (
        <button key={key} type="button" aria-pressed={section === key} aria-controls="hb-reading-panel" onClick={() => selectSection(key)}>
          <span className="hb-navigation-full-label">{SECTIONS[key]}</span>
          <span className="hb-navigation-compact-label">{COMPACT_SECTION_LABELS[key]}</span>
        </button>
      ))}
    </nav>
    <div ref={panel} id="hb-reading-panel" tabIndex={-1} role="region" aria-label={SECTIONS[section]}>
      {section === 'policies' && <HandbookReference/>}
      {section === 'guide' && <HandbookGuide/>}
      {section === 'overview' && <HandbookOverview/>}
      {section === 'about' && <HandbookAbout/>}
    </div>
  </div>;
}
