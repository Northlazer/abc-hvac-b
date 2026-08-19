import Image from 'next/image'
import { Snowflake, Flame, CalendarCheck, Siren, ArrowUpRight } from 'lucide-react'
import { Reveal } from '@/components/reveal'

export function Services() {
  return (
    <section id="services" className="scroll-mt-24 bg-secondary/50">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <Reveal className="max-w-2xl">
          <p className="font-heading text-sm font-semibold tracking-[0.18em] text-primary uppercase">
            Our services
          </p>
          <h2 className="mt-3 text-balance font-display text-4xl font-semibold leading-[1.02] text-foreground sm:text-5xl">
            Everything you need to stay comfortable
          </h2>
          <p className="mt-4 text-pretty text-lg text-muted-foreground">
            From a quick fix to a full system upgrade, our licensed team keeps
            your home cozy in winter and cool all summer long.
          </p>
        </Reveal>

        {/* Asymmetric bento grid */}
        <div className="mt-12 grid gap-4 lg:grid-cols-3 lg:grid-rows-2">
          {/* Featured — spans 2 cols and 2 rows, image-led */}
          <Reveal
            as="a"
            delay={60}
            href="#contact"
            className="group relative flex min-h-64 flex-col justify-end overflow-hidden rounded-[2rem] p-7 shadow-sm ring-1 ring-border/70 transition-all hover:-translate-y-1 hover:shadow-xl lg:col-span-2 lg:row-span-2 lg:min-h-full"
          >
            <Image
              src="/service-ac-repair.png"
              alt="Technician servicing a home air conditioning unit"
              fill
              sizes="(min-width: 1024px) 42rem, 100vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-t from-foreground/85 via-foreground/40 to-transparent"
            />
            <div className="relative">
              <span className="flex size-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg shadow-primary/30">
                <Snowflake className="size-7" />
              </span>
              <h3 className="mt-5 flex items-center gap-2 font-display text-3xl font-semibold text-background">
                AC Repair
                <ArrowUpRight className="size-6 text-background/80 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </h3>
              <p className="mt-2 max-w-md leading-relaxed text-background/85">
                Cooling out, blowing warm, or making strange noises? We diagnose
                and repair all makes and models fast — most in a single visit.
              </p>
            </div>
          </Reveal>

          {/* Heating Installation */}
          <Reveal
            as="a"
            delay={140}
            href="#contact"
            className="group flex flex-col rounded-[2rem] bg-card p-7 shadow-sm ring-1 ring-border/70 transition-all hover:-translate-y-1 hover:shadow-lg"
          >
            <span className="flex size-13 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 text-primary ring-1 ring-primary/15 transition-colors group-hover:from-primary group-hover:to-primary group-hover:text-primary-foreground">
              <Flame className="size-6" />
            </span>
            <h3 className="mt-5 flex items-center gap-1.5 font-heading text-xl font-bold text-foreground">
              Heating Installation
              <ArrowUpRight className="size-4 text-primary opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />
            </h3>
            <p className="mt-1.5 leading-relaxed text-muted-foreground">
              Efficient, right-sized furnaces and heat pumps installed by
              certified pros — financing available.
            </p>
          </Reveal>

          {/* Maintenance Plans */}
          <Reveal
            as="a"
            delay={220}
            href="#contact"
            className="group flex flex-col rounded-[2rem] bg-card p-7 shadow-sm ring-1 ring-border/70 transition-all hover:-translate-y-1 hover:shadow-lg"
          >
            <span className="flex size-13 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 text-primary ring-1 ring-primary/15 transition-colors group-hover:from-primary group-hover:to-primary group-hover:text-primary-foreground">
              <CalendarCheck className="size-6" />
            </span>
            <h3 className="mt-5 flex items-center gap-1.5 font-heading text-xl font-bold text-foreground">
              Maintenance Plans
              <ArrowUpRight className="size-4 text-primary opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />
            </h3>
            <p className="mt-1.5 leading-relaxed text-muted-foreground">
              Seasonal tune-ups that prevent breakdowns, lower energy bills, and
              extend your system&apos;s life.
            </p>
          </Reveal>

          {/* Emergency Service — full-width primary banner */}
          <Reveal
            as="a"
            delay={100}
            href="tel:+15551234567"
            className="group relative flex items-center gap-5 overflow-hidden rounded-[2rem] bg-primary p-7 text-primary-foreground shadow-md shadow-primary/25 transition-all hover:-translate-y-1 hover:shadow-xl lg:col-span-3"
          >
            <div
              aria-hidden
              className="pointer-events-none absolute -right-10 -top-10 size-40 rounded-full bg-primary-foreground/10 blur-2xl"
            />
            <span className="relative flex size-14 shrink-0 items-center justify-center rounded-2xl bg-primary-foreground/15 ring-1 ring-primary-foreground/25">
              <Siren className="size-7" />
            </span>
            <div className="relative flex-1">
              <h3 className="font-display text-2xl font-semibold">
                24/7 Emergency Service
              </h3>
              <p className="mt-1 max-w-xl leading-relaxed text-primary-foreground/90">
                Rapid response when your comfort cannot wait — a real technician,
                day or night, weekends included.
              </p>
            </div>
            <span className="relative hidden items-center gap-2 rounded-full bg-primary-foreground px-5 py-3 font-heading text-sm font-bold text-primary transition-transform group-hover:translate-x-0.5 sm:flex">
              Call now
              <ArrowUpRight className="size-4" />
            </span>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
