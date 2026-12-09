import { useEffect, useRef, useState } from 'react';
import { navLinks } from '../../data/navLinks';
import { Button } from '../ui/Button';
import { CloseIcon, MenuIcon } from '../ui/Icons';
import { Container } from './Container';
import { MobileMenu } from './MobileMenu';

const MOBILE_MENU_ID = 'mobile-menu';

/*
  Must equal Tailwind's `lg` breakpoint (1024px), where the design switches from
  the hamburger to the full nav. JS needs the number because it has to react
  when the viewport crosses it (see the effect below).
*/
const DESKTOP_QUERY = '(min-width: 1024px)';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  // Ref to the toggle button so we can return keyboard focus to it on Escape.
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const closeMenu = () => setIsMenuOpen(false);

  // Escape closes the menu (standard disclosure/menu keyboard behaviour).
  // The listener only exists while the menu is open, and the cleanup removes
  // it, so we never leak listeners.
  useEffect(() => {
    if (!isMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
        // Put focus back where the user was, so they aren't dropped at the
        // top of the page after the menu disappears.
        menuButtonRef.current?.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isMenuOpen]);

  // If the window is widened to desktop while the menu is open (rotating a
  // tablet, resizing a browser), close it. Otherwise `isMenuOpen` would stay
  // true and the menu would pop back open when the window is narrowed again.
  useEffect(() => {
    const mediaQuery = window.matchMedia(DESKTOP_QUERY);

    const handleChange = (event: MediaQueryListEvent) => {
      if (event.matches) setIsMenuOpen(false);
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  return (
    // `relative` + z-index: the mobile menu is positioned against the header
    // and must paint above the hero beneath it.
    <header className="relative z-40 border-b border-line bg-white">
      <Container className="flex h-16 items-center justify-between lg:h-[76px]">
        <a href="#home" className="rounded-button">
          {/* width/height reserve the image's space before it loads, which
              prevents layout shift (CLS). */}
          <img
            src="/images/logo.png"
            alt="Biashara Softwares: Smart Tech For Business"
            width={280}
            height={85}
            className="h-8 w-auto lg:h-10"
          />
        </a>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-10">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  aria-current={link.current ? 'page' : undefined}
                  className={`rounded-button text-base font-medium transition-colors ${
                    link.current ? 'text-brand' : 'text-muted hover:text-ink'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <Button size="sm" className="hidden lg:inline-flex">
          Get a quote
        </Button>

        {/* Disclosure button: aria-expanded tells screen readers the state and
            aria-controls ties it to the panel it opens. The aria-label changes
            with the state because the button contains only an icon. */}
        <button
          ref={menuButtonRef}
          type="button"
          aria-expanded={isMenuOpen}
          aria-controls={MOBILE_MENU_ID}
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setIsMenuOpen((open) => !open)}
          className="grid size-11 place-items-center rounded-button border border-line text-ink transition-colors hover:bg-lavender lg:hidden"
        >
          {isMenuOpen ? (
            <CloseIcon className="size-6" />
          ) : (
            <MenuIcon className="size-6" />
          )}
        </button>
      </Container>

      <MobileMenu id={MOBILE_MENU_ID} isOpen={isMenuOpen} onNavigate={closeMenu} />
    </header>
  );
}
