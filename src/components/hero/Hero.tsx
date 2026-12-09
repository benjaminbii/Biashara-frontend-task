import { heroHighlights } from '../../data/hero';
import { Container } from '../layout/Container';
import { EyebrowBadge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { ArrowRightIcon, CheckBadge } from '../ui/Icons';
import { HeroVisual } from './HeroVisual';

export function Hero() {
  return (
    // aria-labelledby names the region after its heading, so screen reader
    // users can jump to it from the landmarks list.
    <section id="home" aria-labelledby="hero-heading" className="py-12 md:py-16 lg:py-24">
      {/* Single column and centred below lg; two columns and left-aligned at lg. */}
      <Container className="grid items-center gap-12 text-center lg:grid-cols-[1.1fr_1fr] lg:text-left">
        <div>
          <EyebrowBadge>Smart Tech For Business</EyebrowBadge>

          {/* The only <h1> on the page. The highlighted word is wrapped in a
              <span> (not a heading or <strong>) because it is styling only. */}
          <h1
            id="hero-heading"
            className="mt-5 text-[2.375rem] leading-[1.1] font-extrabold tracking-tight text-balance md:text-6xl lg:text-[4rem]"
          >
            Take your business <span className="text-brand">online</span>, the smart way.
          </h1>

          <p className="mx-auto mt-5 max-w-[34rem] text-lg leading-relaxed text-muted lg:mx-0">
            Websites, web apps and mobile apps for Kenyan businesses, built fast, ready
            for M-PESA, and supported by a local team.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <Button>
              Start your project <ArrowRightIcon className="size-4" />
            </Button>
            <Button variant="outline">See our work</Button>
          </div>

          {/* A list, because these are three parallel items. `w-fit mx-auto`
              keeps the stacked mobile list centred as one block while the
              check icons stay aligned with each other. */}
          <ul className="mx-auto mt-8 flex w-fit flex-col gap-3 sm:w-auto sm:flex-row sm:justify-center sm:gap-6 lg:mx-0 lg:justify-start">
            {heroHighlights.map((item) => (
              <li key={item} className="flex items-center gap-2 text-base font-medium">
                <CheckBadge className="size-6" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <HeroVisual />
      </Container>
    </section>
  );
}
