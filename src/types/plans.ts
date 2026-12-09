import type { Plan } from '../types/pricing';

/**
 * Pricing content lives here, separate from the UI, so that:
 *  - the three cards are rendered from ONE component (the brief requires this),
 *  - copy/price changes never touch JSX, and
 *  - the data could later be swapped for an API response without changing the UI.
 *
 * Prices are sample data (see the brief). Amounts are plain numbers in KES;
 * formatting happens at render time in utils/formatPrice.ts.
 */
export const plans: Plan[] = [
    {
        id: 'starter',
        kind: 'fixed',
        name: 'Starter',
        description: 'For small shops and freelancers getting online.',
        prices: { 'one-off': 25000, monthly: 2500 },
        features: [
            'One-page website',
            'Mobile-friendly design',
            'WhatsApp chat button',
            '1 month of support',
        ],
        ctaLabel: 'Choose Starter',
    },
    {
        id: 'business',
        kind: 'fixed',
        name: 'Business',
        description: 'For growing businesses that sell online.',
        prices: { 'one-off': 60000, monthly: 6000 },
        features: [
            'Up to 8 pages',
            'Edit content yourself (CMS)',
            'M-PESA payments',
            'Basic SEO setup',
            '3 months of support',
        ],
        ctaLabel: 'Choose Business',
        badge: 'Most popular',
        highlighted: true,
    },
    {
        id: 'custom',
        kind: 'custom',
        name: 'Custom',
        description: 'For web apps, systems and integrations.',
        headline: "Let's talk",
        note: 'Quoted after a free consultation',
        features: [
            'Web or mobile app',
            'Integrations (M-PESA, ERP, APIs)',
            'Dedicated project lead',
            'Ongoing support plans',
        ],
        ctaLabel: 'Book a call',
    },
];
