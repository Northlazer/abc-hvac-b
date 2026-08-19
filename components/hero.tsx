import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Reveal } from '@/components/reveal'
import { Phone, Star, ShieldCheck, Award, BadgeCheck } from 'lucide-react'

const TRUST_BADGES = [
  { icon: Star, title: '4.9 / 5.0', subtitle: '600+ Google reviews' },
  { icon: ShieldCheck, title: 'BBB A+', subtitle: 'Accredited business' },
  { icon: Award, title: '20+ Years', subtitle: 'Serving the valley' },
  { icon: BadgeCheck, title: 'Licensed', subtitle: '& fully insured' },
]

export function Hero() {
  return (
    <section id="top" className="grain relative overflow-hidden">
      {/* soft daylight gradient wash + warm accent glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-accent/60 via-background to-background"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-24 -z-10 size-[32rem] rounded-full bg-primary/10 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 pt-14 pb-24 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:pt-24 lg:pb-32">
        {/* Copy — intentionally left-weighted, not centered */}
        <div className="flex flex-col">
          <Reveal>
            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-card px-3.5 py-1.5 text-sm font-medium text-foreground shadow-sm ring-1 ring-border">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary/70" />
                <span className="relative inline-flex size-2 rounded-full bg-primary" />
              </span>
              24/7 Emergency Service Available
            </span>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="mt-6 text-balance font-display text-[2.75rem] font-semibold leading-[0.98] text-foreground sm:text-6xl lg:text-[4.25rem]">
              Stay comfortable in{' '}
              <span className="relative whitespace-nowrap text-primary">
                every season
                <svg
                  aria-hidden
                  viewBox="0 0 300 18"
                  preserveAspectRatio="none"
                  className="absolute -bottom-2 left-0 h-3 w-full text-primary/35"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="5"
                  strokeLinecap="round"
                >
                  <path d="M4 12 C 80 4, 150 4, 296 9" />
                </svg>
              </span>
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="mt-7 max-w-md text-pretty text-lg leading-relaxed text-muted-foreground">
              Fast, friendly heating and cooling repair, installation, and
              maintenance from a local team your neighbors trust. Upfront
              pricing, no surprises.
            </p>
          </Reveal>

          <Reveal delay={240}>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button
                nativeButton={false}
                className="h-13 rounded-full px-7 text-base font-semibold shadow-md shadow-primary/25 transition-transform hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/30"
                render={<a href="#contact" />}
              >
                Get Your Free Quote
              </Button>
              <Button
                nativeButton={false}
                variant="outline"
                className="h-13 rounded-full border-border bg-card px-7 text-base font-semibold transition-transform hover:-translate-y-0.5"
                render={<a href="tel:+15551234567" />}
              >
                <Phone className="size-4 text-primary" />
                Call (555) 123-4567
              </Button>
            </div>
          </Reveal>

          {/* Trust badges */}
          <dl className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {TRUST_BADGES.map((badge, i) => (
              <Reveal
                as="div"
                key={badge.title}
                delay={320 + i * 70}
                className="flex flex-col gap-1 rounded-2xl bg-card/80 p-3.5 shadow-sm ring-1 ring-border/70 backdrop-blur-sm"
              >
                <badge.icon className="size-5 text-primary" />
                <dt className="font-heading text-sm font-bold text-foreground">
                  {badge.title}
                </dt>
                <dd className="text-xs text-muted-foreground">{badge.subtitle}</dd>
              </Reveal>
            ))}
          </dl>
        </div>

        {/* Image — angled, overlapping, with an accent block peeking behind */}
        <Reveal delay={120} className="relative">
          <div
            aria-hidden
            className="absolute -right-3 -top-5 h-full w-full rotate-3 rounded-[2.5rem] bg-primary/15 sm:-right-5"
          />
          <div className="absolute -left-4 bottom-8 -z-0 hidden size-24 rounded-[1.75rem] bg-accent ring-1 ring-border/60 lg:block" />
          <div className="relative -rotate-2 overflow-hidden rounded-[2.5rem] shadow-2xl shadow-foreground/15 ring-1 ring-border/60 transition-transform duration-500 hover:rotate-0">
            <Image
              src="/hero-technician.png"
              alt="A friendly ABC Heating & Cooling technician servicing a home air conditioning unit in warm daylight"
              width={720}
              height={820}
              priority
              className="h-full w-full object-cover"
            />
          </div>
          {/* floating rating chip */}
          <div className="absolute -bottom-5 left-2 flex items-center gap-3 rounded-2xl bg-card p-3 pr-4 shadow-xl ring-1 ring-border sm:left-4">
            <span className="flex size-11 items-center justify-center rounded-xl bg-primary/12 text-primary">
              <Star className="size-5 fill-primary" />
            </span>
            <div className="leading-tight">
              <p className="font-heading text-sm font-bold text-foreground">
                Same-day service
              </p>
              <p className="text-xs text-muted-foreground">
                Most repairs done in one visit
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
