/** Short trust points shown under the hero buttons. */
export const heroHighlights = ['Mobile-friendly', 'M-PESA ready', 'Local support'];

/** Where a floating card sits around the mascot circle (see HeroVisual). */
export type ActivityPosition = 'top-left' | 'bottom-right';

export interface ActivityCardData {
  id: string;
  title: string;
  detail: string;
  position: ActivityPosition;
  /** Shows the small orange status dot before the title. */
  showDot?: boolean;
}

/** Decorative "live activity" cards that float around the mascots. */
export const activityCards: ActivityCardData[] = [
  {
    id: 'site-launched',
    title: 'Site launched',
    detail: 'Kawa House · 2 min ago',
    position: 'top-left',
    showDot: true,
  },
  {
    id: 'new-order',
    title: 'New order via M-PESA',
    detail: 'KES 2,450 · Duka Fresh',
    position: 'bottom-right',
  },
];
