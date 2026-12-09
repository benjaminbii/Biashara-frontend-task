import type { BillingMode, Plan } from '../../types/pricing';
import { cn } from '../../utils/cn';
import { formatPrice } from '../../utils/formatPrice';
import { PillBadge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { CheckBadge } from '../ui/Icons';

interface PricingCardProps {
  plan: Plan;
  billingMode: BillingMode;
}

/** Labels shown next to / under the price for each mode. */
const modeSuffix: Record<BillingMode, string> = {
  'one-off': 'one-off',
  monthly: '/month',
};

/** The mode that is NOT selected, shown as the smaller "or ..." line. */
const otherMode = (mode: BillingMode): BillingMode =>
  mode === 'one-off' ? 'monthly' : 'one-off';

/**
 * Renders the price block. Split out because fixed and custom plans differ only
 * here; everything else in the card is shared.
 */
function PriceBlock({ plan, billingMode }: PricingCardProps) {
  // Narrowing on the `kind` discriminant lets TypeScript prove `plan.prices`
  // exists in the first branch, so no optional chaining is needed.
  if (plan.kind === 'custom') {
    return (
      <>
        <p className="price-amount">{plan.headline}</p>
        <p className="mt-2 text-sm text-muted">{plan.note}</p>
      </>
    );
  }

  const alternative = otherMode(billingMode);

  return (
    <>
      <p className="flex flex-wrap items-baseline gap-x-2">
        <span className="price-amount">{formatPrice(plan.prices[billingMode])}</span>
        <span className="text-base font-medium text-muted">
          {modeSuffix[billingMode]}
        </span>
      </p>
      <p className="mt-2 text-sm text-muted">
        or {formatPrice(plan.prices[alternative])}
        {alternative === 'monthly' ? '/month' : ' one-off'}
      </p>
    </>
  );
}

export function PricingCard({ plan, billingMode }: PricingCardProps) {
  return (
    <li
      className={cn(
        // .card is `relative`, which anchors the absolutely-positioned badge.
        'card',
        plan.highlighted ? 'card-highlight' : 'card-default',
      )}
    >
      {plan.badge && (
        // -top-3.5 straddles the card's top border, as in the design.
        <span className="absolute -top-3.5 left-6 md:left-8">
          <PillBadge>{plan.badge}</PillBadge>
        </span>
      )}

      <h3 className="text-2xl font-bold">{plan.name}</h3>
      <p className="mt-2 min-h-[3rem] text-base text-muted">{plan.description}</p>

      <div className="mt-6">
        <PriceBlock plan={plan} billingMode={billingMode} />
      </div>

      {/* flex-1 pushes the button to the card bottom, so the three buttons line
          up even when the cards have different numbers of features. */}
      <ul className="mt-6 flex-1 space-y-3">
        {plan.features.map((feature) => (
          <li key={feature} className="feature-item">
            <CheckBadge className="size-6" />
            {feature}
          </li>
        ))}
      </ul>

      <Button
        variant={plan.highlighted ? 'primary' : 'outline'}
        fullWidth
        className="mt-8"
        // Without this, a screen reader lists three identical "Choose" buttons
        // out of context; the label makes each one self-explanatory.
        aria-label={`${plan.ctaLabel}, ${plan.name} package`}
      >
        {plan.ctaLabel}
      </Button>
    </li>
  );
}
