import type { NavLink } from '../types/nav';

/**
 * Single source of truth for the navigation, used by BOTH the desktop nav and
 * the mobile menu, so the two can never drift apart.
 *
 * The brief says real links aren't needed, so only #home and #pricing point at
 * sections that exist; the rest are in-page placeholders.
 */
export const navLinks: NavLink[] = [
    { label: 'Home', href: '#home', current: true },
    { label: 'Services', href: '#services' },
    { label: 'Products', href: '#products' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
];
