import { ArrowRight, ClipboardCheck, FilePlus, LockKeyhole, Sprout, Target } from 'lucide-react';
import { useAppStore } from '../../store';
import { ThemePreference } from './theme-preference';
import { SiteFooter } from './site-footer';
import { WelcomeGradeScene } from '../illustrations/welcome-grade-scene';

/** Welcome-only illustration; no sample grades enter the user's record. */
function WelcomeArtwork() {
  return <div className="v2-art" aria-hidden="true">
    <WelcomeGradeScene />
    <span className="v2-welcome-plant"><Sprout /></span>
  </div>;
}

/** Welcome entry links directly to the relevant Handbook sections. */
export function WelcomeV2() {
  const openWorkspace = (tab: 'calculator' | 'guide' | 'about') => {
    useAppStore.setState({ activeTab: tab, isWelcomeDismissed: true });
    window.scrollTo({ top: 0, behavior: 'instant' });
  };
  return <div className="rd-welcome v2-welcome">
    <header className="v2-header">
      <span className="v2-brand"><span aria-hidden="true">✳</span><span className="v2-brand-copy">BU GWA <span className="v2-brand-descriptor">Calculator</span></span></span>
      <button type="button" className="v2-about-link" onClick={() => openWorkspace('about')}>About</button>
      <ThemePreference />
    </header>
    <main>
      <section className="v2-hero" aria-labelledby="v2-title"><div className="v2-introduction">
        <h1 id="v2-title">
          <span className="v2-title-line">Small steps.</span>{' '}
          <span className="v2-title-line">Clearer <span className="v2-title-accent">semesters.<svg className="v2-heading-underline" viewBox="0 0 120 20" aria-hidden="true" focusable="false"><path d="M5 15Q61 2 114 5" /></svg></span></span>
        </h1>
        <p>Calculate your GWA and see how next semester’s grades could change it.</p>
        <div className="v2-actions">
          <button type="button" className="v2-primary" onClick={() => openWorkspace('calculator')}>Open Calculator <ArrowRight size={18} aria-hidden="true" /></button>
          <button type="button" className="v2-guide-button" onClick={() => openWorkspace('guide')}>How it works</button>
        </div>
      </div><WelcomeArtwork /></section>
      <section className="v2-steps" aria-labelledby="v2-steps-title">
        <h2 id="v2-steps-title" className="sr-only">Getting started</h2>
        <ol role="list">
          <li><span className="v2-step-mark" aria-hidden="true"><FilePlus size={20} /></span><div><h3>Add your courses</h3><p>Enter or import grades and units.</p></div></li>
          <li><span className="v2-step-mark" aria-hidden="true"><ClipboardCheck size={20} /></span><div><h3>Review your record</h3><p>Check your entries and pending grades.</p></div></li>
          <li><span className="v2-step-mark" aria-hidden="true"><Target size={20} /></span><div><h3>Calculate and plan</h3><p>See your GWA and explore future grades.</p></div></li>
        </ol>
        <p className="v2-welcome-privacy"><LockKeyhole size={16} aria-hidden="true" />Your saved grades stay in this browser.</p>
      </section>
    </main>
    <SiteFooter />
  </div>;
}
