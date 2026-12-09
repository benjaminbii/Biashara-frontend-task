import type { ReactNode } from 'react';
/**
 * Solid orange pill (e.g. "Most popular"), styled by .badge-pill in index.css.
 *
 * Contrast note: white on #FF7A1F is below WCAG AA for small text. The design
 * specifies it, so we match it; swapping the text to `text-ink` in the CSS
 * class is a one-line change if stricter contrast is preferred.
 */
export function PillBadge({ children }: { children: ReactNode }) {
  return <span className="badge-pill">{children}</span>;
}

/** Soft peach pill with a status dot (the hero eyebrow), styled by .badge-eyebrow. */
export function EyebrowBadge({ children }: { children: ReactNode }) {
  return (
    <span className="badge-eyebrow">
      {/* The dot is decorative, so it is hidden from screen readers. */}
      <span aria-hidden="true" className="size-2 rounded-full bg-accent" />
      {children}
    </span>
  );
}
