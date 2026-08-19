import { Button } from '@/components/ui/button'
import { Check } from 'lucide-react'

const PROMISES = [
  'Free, no-obligation estimates',
  'Upfront flat-rate pricing',
  'No hidden fees, ever',
  'No overtime charges for emergencies',
]

export function PricingCallout() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-12">
      <div className="relative overflow-hidden rounded-[2rem] bg-primary px-6 py-10 text-primary-foreground shadow-lg sm:px-10 lg:px-14 lg:py-14">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-16 -top-16 size-64 rounded-full bg-primary-foreground/10 blur-2xl"
        />
        <div className="relative grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="text-balance font-heading text-3xl font-extrabold tracking-tight sm:text-4xl">
              Free estimate. No hidden fees.
            </h2>
            <p className="mt-4 max-w-md text-pretty text-lg leading-relaxed text-primary-foreground/90">
              You will always know the price before we start. Transparent,
              honest quotes with no surprises when the bill arrives.
            </p>
            <Button
              nativeButton={false}
              variant="secondary"
              className="mt-7 h-13 rounded-full bg-card px-7 text-base font-semibold text-foreground shadow-sm hover:bg-card/90"
              render={<a href="#contact" />}
            >
              Request Your Free Estimate
            </Button>
          </div>

          <ul className="grid gap-3 sm:grid-cols-2">
            {PROMISES.map((promise) => (
              <li
                key={promise}
                className="flex items-center gap-3 rounded-2xl bg-primary-foreground/10 px-4 py-3.5 text-sm font-medium ring-1 ring-primary-foreground/15"
              >
                <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary-foreground text-primary">
                  <Check className="size-3.5" />
                </span>
                {promise}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
