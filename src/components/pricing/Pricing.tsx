import { useState } from 'react';
import { plans } from '../../data/plans';
import type { BillingMode } from '../../types/pricing';
import { Container } from '../layout/Container';
import { BillingToggle } from './BillingToggle';
import { PricingCard } from './PricingCard';

export function Pricing() {
  /*
    The billing mode is state HERE, in the nearest common parent of the toggle
    (which changes it) and the cards (which read it). That is the simplest
    correct place; Context or a state library would be overkill for one value.
    'one-off' is the default because that is the state shown in the design.
  */
  const [billingMode, setBillingMode] = useState<BillingMode>('one-off');

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="bg-lavender py-16 md:py-20 lg:py-24"
    >
      <Container>
        <div className="text-center">
          <p className="section-eyebrow">Pricing</p>
          <h2 id="pricing-heading" className="section-title">
            Simple pricing for every stage
          </h2>
          <p className="section-lead">
            Pick a package that fits your business today. You can always grow into the
            next one.
          </p>
          <div className="mt-8">
            <BillingToggle value={billingMode} onChange={setBillingMode} />
          </div>
        </div>

        {/*
          1 column on mobile, 2 on tablet, 3 on desktop. On tablet the last
          card (Custom) spans both columns, as in the 768px design; at lg it
          returns to a single column span. `items-stretch` (the grid default)
          keeps cards on a row the same height.
          pt-4 leaves room for the badge that overhangs the first row.
        */}
        <ul className="mt-12 grid gap-6 pt-4 md:grid-cols-2 lg:grid-cols-3">
          {plans.map((plan) => (
            <PricingCard key={plan.id} plan={plan} billingMode={billingMode} />
          ))}
        </ul>

        <p className="mt-8 text-center text-sm text-muted">
          Prices shown are sample data for this task only.
        </p>
      </Container>
    </section>
  );
}
