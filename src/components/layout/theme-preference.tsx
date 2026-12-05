import { flushSync } from 'react-dom';
import { useAppStore } from '../../store';

/** Toggle the effective theme; existing system preferences resolve centrally in App. */
export function ThemePreference() {
  const setTheme = useAppStore(s => s.setTheme);
  const toggleTheme = () => {
    const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTheme(theme);
      return;
    }
    document.startViewTransition(() => flushSync(() => setTheme(theme)));
  };

  return <button type="button" className="rd-theme rd-theme-toggle" onClick={toggleTheme}>
    <svg className="rd-theme-window" viewBox="0 0 36 36" width="36" height="36" aria-hidden="true" focusable="false">
      <g className="rd-theme-sunrise">
        <path d="M5 30V17a13 13 0 0 1 26 0v13a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2Z" fill="#ffedbf"/>
        <circle cx="18" cy="17" r="6" fill="#f48242"/>
        <path d="M5 26q7-7 14-2t12-1v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2Z" fill="#efb54c"/>
      </g>
      <g className="rd-theme-moonrise">
        <path d="M5 30V17a13 13 0 0 1 26 0v13a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2Z" fill="#303957"/>
        <path d="M19 10a7 7 0 1 0 5 10 6.4 6.4 0 0 1-5-10Zm6 1 1 2 2 1-2 1-1 2-1-2-2-1 2-1Z" fill="#ffe29a"/>
        <path d="M5 26q7-7 14-2t12-1v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2Z" fill="#7490ce"/>
      </g>
    </svg>
    <span className="rd-theme-label rd-theme-label-dark">Switch to dark mode</span>
    <span className="rd-theme-label rd-theme-label-light">Switch to light mode</span>
  </button>;
}
