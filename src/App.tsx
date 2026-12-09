import { Header } from './components/layout/Header';
import { Hero } from './components/hero/Hero';
import { Pricing } from './components/pricing/Pricing';
 
export function App() {
  return (
    <>
      {/* Skip link: the first tab stop lets keyboard users jump past the
          header navigation straight to the content. It is visually hidden
          until it receives focus. */}
      <a
        href="#main"
        className="sr-only z-50 rounded-button bg-brand px-4 py-2 font-semibold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
 
      <Header />
 
      {/* tabIndex={-1} lets the skip link move focus here, so the next Tab
          continues from the content instead of from the top of the page. */}
      <main id="main" tabIndex={-1} className="focus:outline-none">
        <Hero />
        <Pricing />
      </main>
    </>
  );
}
