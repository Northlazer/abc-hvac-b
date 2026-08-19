import { ShieldCheck, Clock, CreditCard, ThumbsUp } from 'lucide-react'
import { Reveal } from '@/components/reveal'

const POINTS = [
  {
    icon: ShieldCheck,
    title: 'Licensed & insured',
    description:
      'Every technician is background-checked, certified, and fully insured for your total peace of mind.',
  },
  {
    icon: Clock,
    title: '24/7 emergency',
    description:
      'Heat waves and cold snaps do not wait. We answer round the clock, every day of the year.',
  },
  {
    icon: CreditCard,
    title: 'Financing available',
    description:
      'Flexible, low-monthly payment options on new systems so comfort fits your budget.',
  },
  {
    icon: ThumbsUp,
    title: 'Satisfaction guaranteed',
    description:
      'If you are not happy, we make it right. Our work is backed by a 100% satisfaction promise.',
  },
]

export function WhyUs() {
  return (
    <section id="why-us" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-16 sm:px-6 lg:py-24">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:items-center">
        <Reveal>
          <p className="font-heading text-sm font-semibold tracking-[0.18em] text-primary uppercase">
            Why choose us
          </p>
          <h2 className="mt-3 text-balance font-display text-4xl font-semibold leading-[1.02] text-foreground sm:text-5xl">
            A local team homeowners actually recommend
          </h2>
          <p className="mt-5 text-pretty text-lg leading-relaxed text-muted-foreground">
            For more than two decades, families across the valley have trusted
            ABC Heating &amp; Cooling for honest advice, quality work, and
            genuinely friendly service. We treat your home like our own.
          </p>
          <div className="mt-8 flex items-center gap-4 rounded-3xl bg-accent/60 p-5 ring-1 ring-border/60">
            <span className="font-display text-5xl font-semibold text-primary">
              20+
            </span>
            <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
              years keeping local homes comfortable — one honest visit at a
              time.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2">
          {POINTS.map((point, i) => (
            <Reveal
              as="div"
              key={point.title}
              delay={i * 100}
              className="group flex flex-col rounded-[2rem] bg-card p-6 shadow-sm ring-1 ring-border/70 transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <span className="flex size-13 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 text-primary ring-1 ring-primary/15 transition-transform group-hover:scale-105">
                <point.icon className="size-6" />
              </span>
              <h3 className="mt-4 font-heading text-lg font-bold text-foreground">
                {point.title}
              </h3>
              <p className="mt-1.5 leading-relaxed text-muted-foreground">
                {point.description}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
