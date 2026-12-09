import {
  activityCards,
  type ActivityCardData,
  type ActivityPosition,
} from '../../data/hero';

/*
  Card offsets measured against the 768px and 1280px designs. They are
  relative to the circle, so the cards stay attached to the mascots as the
  visual scales between breakpoints.
*/
const positionClasses: Record<ActivityPosition, string> = {
  'top-left': 'top-[50px] -left-[97px] lg:-left-[31px]',
  'bottom-right': 'bottom-[55px] -right-[98px] lg:-right-[31px]',
};

function ActivityCard({ title, detail, position, showDot }: ActivityCardData) {
  return (
    <div
      className={`absolute hidden rounded-xl border border-line bg-white px-4 py-3 shadow-[0_8px_24px_rgba(29,11,69,0.08)] md:block ${positionClasses[position]}`}
    >
      <p className="flex items-center gap-2 text-sm font-semibold text-ink">
        {showDot && <span aria-hidden="true" className="size-2 rounded-full bg-accent" />}
        {title}
      </p>
      <p className="text-[0.8125rem] text-muted">{detail}</p>
    </div>
  );
}

/**
 * Mascot illustration on a lavender circle.
 *
 * The sizes are explicit per breakpoint (not fluid) because the design fixes
 * them at 390 / 768 / 1280, and a fixed box also gives the image a stable
 * aspect ratio, so the layout cannot jump when it loads.
 */
export function HeroVisual() {
  return (
    <div className="relative mx-auto h-[290px] w-[270px] md:h-[360px] md:w-[340px] lg:mx-0 lg:ml-auto lg:h-[440px] lg:w-[420px]">
      {/* Decorative background circle, bottom-aligned so the mascots stand on it. */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 size-[270px] rounded-full bg-lavender md:size-[340px] lg:size-[420px]"
      />

      {/* The mascots image already contains the small peach dot above the
          fox's head, so it is not drawn separately.
          alt is empty on purpose: the image is purely decorative. The
          brand name is already announced by the logo and the headline.
          width/height match the file's real size to reserve space (no CLS).
          loading="eager" + fetchPriority="high": it is the largest visual in
          the first screen (the likely LCP), so it must not be lazy-loaded. */}
      <img
        src="/images/mascots.webp"
        alt=""
        width={534}
        height={1014}
        loading="eager"
        fetchPriority="high"
        className="absolute bottom-0 left-1/2 h-full w-auto max-w-none -translate-x-1/2"
      />

      {activityCards.map((card) => (
        <ActivityCard key={card.id} {...card} />
      ))}
    </div>
  );
}
