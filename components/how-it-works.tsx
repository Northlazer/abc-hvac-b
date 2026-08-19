import { PhoneCall, Search, Wrench } from 'lucide-react'
import { Reveal } from '@/components/reveal'

const STEPS = [
  {
    icon: PhoneCall,
    step: 'Step 1',
    title: 'Call or book online',
    description:
      'Reach out any time. Our friendly local team answers fast and schedules a visit that works for you — including same-day slots.',
  },
  {
    icon: Search,
    step: 'Step 2',
    title: 'We diagnose the issue',
    description:
      'A licensed technician inspects your system, explains what is going on in plain language, and gives you an upfront, honest quote.',
  },
  {
    icon: Wrench,
    step: 'Step 3',
    title: 'We fix it right',
    description:
      'We get your comfort back — most repairs are completed in a single visit and every job is backed by our satisfaction guarantee.',
  },
]

export function HowItWorks() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
      <Reveal className="mx-auto max-w-2xl text-center">
        <p className="font-heading text-sm font-semibold tracking-[0.18em] text-primary uppercase">
          How it works
        </p>
        <h2 className="mt-3 text-balance font-display text-4xl font-semibold leading-[1.02] text-foreground sm:text-5xl">
          Comfort restored in three simple steps
        </h2>
        <p className="mt-4 text-pretty text-lg text-muted-foreground">
          No runaround, no confusing jargon. Just a clear, honest process from
          the first call to a fully working system.
        </p>
      </Reveal>

      <div className="relative mt-14">
        {/* organic dashed connector between steps (desktop) */}
        <svg
          aria-hidden
          viewBox="0 0 1000 60"
          preserveAspectRatio="none"
          className="absolute -top-2 left-0 hidden h-16 w-full text-primary/30 md:block"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray="2 12"
        >
          <path d="M170 30 C 330 -6, 420 66, 500 30 C 590 -8, 690 66, 830 30" />
        </svg>

        <ol className="grid gap-6 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <Reveal
              as="li"
              key={s.title}
              delay={i * 120}
              className="group relative flex flex-col rounded-[2rem] bg-card p-7 shadow-sm ring-1 ring-border/70 transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <span className="pointer-events-none absolute right-6 top-5 font-display text-6xl font-semibold text-primary/10">
                {i + 1}
              </span>
              <span className="flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 text-primary ring-1 ring-primary/15 transition-transform group-hover:scale-105">
                <s.icon className="size-6" />
              </span>
              <p className="mt-5 font-heading text-sm font-semibold text-primary">
                {s.step}
              </p>
              <h3 className="mt-1 font-heading text-xl font-bold text-foreground">
                {s.title}
              </h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">
                {s.description}
              </p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
