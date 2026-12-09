import type { SVGProps } from 'react';

/*
  Inline SVG icons instead of an icon library: there are only four, so a
  dependency would cost far more bytes than these few paths.
 
  All are decorative (the text next to them carries the meaning), so they are
  hidden from screen readers with aria-hidden. Buttons that contain only an
  icon get an aria-label on the button itself.
*/

type IconProps = SVGProps<SVGSVGElement>;

/** Purple check inside a lavender circle, used for feature/highlight lists. */
export function CheckBadge({ className = '' }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`check-badge ${className}`}>
      <svg viewBox="0 0 16 16" fill="none" className="size-3.5 text-brand">
        <path
          d="m3.5 8.5 3 3 6-7"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

export function ArrowRightIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" {...props}>
      <path
        d="M3 8h10m0 0L9 4m4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function MenuIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M4 7h16M4 12h16M4 17h16"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="m6 6 12 12M18 6 6 18"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
