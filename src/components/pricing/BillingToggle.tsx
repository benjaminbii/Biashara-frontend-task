import type { BillingMode } from '../../types/pricing';
import { cn } from '../../utils/cn';

interface BillingToggleProps {
  value: BillingMode;
  onChange: (mode: BillingMode) => void;
}

/** Options are data so the buttons are rendered by one loop, not copy-pasted. */
const options: Array<{ mode: BillingMode; label: string }> = [
  { mode: 'one-off', label: 'One-off' },
  { mode: 'monthly', label: 'Monthly' },
];

/**
 * Controlled component: it holds no state, so the value shown here and the
 * prices on the cards cannot get out of sync (single source of truth in Pricing).
 *
 * Built from two real buttons in a labelled group with `aria-pressed`, rather
 * than a checkbox or role="switch", because it picks one of two NAMED options
 * (not an on/off setting). Native buttons also give keyboard support for free.
 */
export function BillingToggle({ value, onChange }: BillingToggleProps) {
  return (
    <div
      role="group"
      aria-label="Billing type"
      className="inline-flex rounded-full border border-line bg-white p-1"
    >
      {options.map(({ mode, label }) => {
        const isActive = value === mode;
        return (
          <button
            key={mode}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(mode)}
            className={cn(
              'rounded-full px-5 py-2 text-base font-semibold transition-colors',
              isActive ? 'bg-ink text-white' : 'text-muted hover:text-ink',
            )}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
