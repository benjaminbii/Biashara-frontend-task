import { navLinks } from '../../data/navLinks';
import { Button } from '../ui/Button';
import { Container } from './Container';

interface MobileMenuProps {
  /** Must match the button's aria-controls so assistive tech can link them. */
  id: string;
  isOpen: boolean;
  /** Called after a link is chosen so the menu doesn't stay open over the page. */
  onNavigate: () => void;
}

/**
 * Presentational dropdown for tablet/mobile. It owns no state: the Header owns
 * `isOpen` because the toggle button (in the Header) and Escape/resize handling
 * need the same value.
 */
export function MobileMenu({ id, isOpen, onNavigate }: MobileMenuProps) {
  return (
    <div
      id={id}
      // The `hidden` attribute (not just a CSS class) removes the closed menu
      // from the accessibility tree and the tab order, so keyboard users don't
      // tab through invisible links.
      hidden={!isOpen}
      // lg:hidden: the desktop nav takes over from the lg breakpoint.
      className="absolute inset-x-0 top-full border-b border-line bg-white shadow-lg lg:hidden"
    >
      <Container className="py-4">
        <nav aria-label="Mobile">
          <ul className="flex flex-col">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={onNavigate}
                  aria-current={link.current ? 'page' : undefined}
                  className={`block rounded-button px-3 py-3 text-base font-medium ${
                    link.current ? 'text-brand' : 'text-ink hover:bg-lavender'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <Button fullWidth className="mt-3" onClick={onNavigate}>
            Get a quote
          </Button>
        </nav>
      </Container>
    </div>
  );
}
