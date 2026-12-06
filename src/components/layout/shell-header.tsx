import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { BookOpen, Calculator, ChartNoAxesCombined, GraduationCap, House } from 'lucide-react';
import { useAppStore } from '../../store';
import type { AppTab } from '../../types';
import { ThemePreference } from './theme-preference';

const COMPACT_NAV = '(max-width: 1023px)';
const NAV_ITEMS = [
  { tab: 'calculator', label: 'Calculator', Icon: Calculator },
  { tab: 'simulator', label: 'Simulator', Icon: ChartNoAxesCombined },
  { tab: 'scholarship', label: 'Scholarship', Icon: GraduationCap },
  { tab: 'handbook', label: 'Handbook', Icon: BookOpen },
] as const;

function subscribeToCompactNav(onChange: () => void) {
  const query = matchMedia(COMPACT_NAV);
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
}

/** Responsive navigation with one shared theme preference and stable tab identities. */
export function ShellHeader() {
  const activeTab = useAppStore(s => s.activeTab);
  const setActiveTab = useAppStore(s => s.setActiveTab);
  const [isOpen, setIsOpen] = useState(false);
  const isCompact = useSyncExternalStore(subscribeToCompactNav, () => matchMedia(COMPACT_NAV).matches);
  const menuButton = useRef<HTMLButtonElement>(null);
  const navigation = useRef<HTMLElement>(null);
  const currentTab = activeTab === 'about' || activeTab === 'policies' || activeTab === 'guide' ? 'handbook' : activeTab;
  useEffect(() => {
    if (!isOpen) return;
    const closeOnOutsidePress = (event: PointerEvent) => {
      const path = event.composedPath();
      if (path.some(item => item === menuButton.current || item === navigation.current)) return;
      if (navigation.current?.contains(document.activeElement)) menuButton.current?.focus();
      setIsOpen(false);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || event.defaultPrevented) return;
      event.preventDefault();
      setIsOpen(false);
      menuButton.current?.focus();
    };
    const stopWatching = subscribeToCompactNav(() => setIsOpen(false));
    document.addEventListener('pointerdown', closeOnOutsidePress);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      stopWatching();
      document.removeEventListener('pointerdown', closeOnOutsidePress);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [isOpen]);

  function navigate(tab: AppTab) {
    setActiveTab(tab);
    if (isOpen) menuButton.current?.focus();
    setIsOpen(false);
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }
  return <header className="rd-welcome rd-shell-header">
    <a className="rd-skip" href="#academic-workspace">Skip to workspace</a>
    <button className="rd-brand rd-brand-button" onClick={() => navigate('calculator')} aria-label="BU GWA calculator home">
      <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><path d="M12 2v20M2 12h20M5 5l14 14M5 19 19 5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/></svg>
      <span className="rd-brand-copy">BU GWA <span className="rd-brand-descriptor">Calculator</span></span>
    </button>
    <ThemePreference/>
    <button ref={menuButton} type="button" className="rd-menu-button" aria-expanded={isOpen} aria-controls="primary-navigation" onClick={() => setIsOpen(open => !open)}>
      <span className="rd-menu-lines" aria-hidden="true"><span /><span /></span>Menu
    </button>
    <nav ref={navigation} id="primary-navigation" className={isOpen ? 'rd-navigation is-open' : 'rd-navigation'} aria-label="Main navigation" inert={isCompact && !isOpen}>
      {NAV_ITEMS.map(({tab,label,Icon}) => <button type="button" key={tab} aria-current={currentTab === tab ? 'page' : undefined} onClick={() => navigate(tab)}><Icon className="rd-nav-icon" size={18} aria-hidden="true" />{label}</button>)}
      <button type="button" className="v2-welcome-link" onClick={() => useAppStore.setState({ isWelcomeDismissed: false })}><House className="rd-nav-icon" size={18} aria-hidden="true" />Welcome</button>
    </nav>
  </header>;
}
