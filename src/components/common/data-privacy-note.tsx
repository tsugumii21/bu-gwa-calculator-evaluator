import type { ReactNode } from 'react';

/** Displays a data-handling note alongside record tools. */
export function DataPrivacyNote({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <p className="data-privacy-note" id={id}>
      {children}
    </p>
  );
}
