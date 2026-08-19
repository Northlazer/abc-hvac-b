import Image from 'next/image'
import { MapPin } from 'lucide-react'

const CITIES = [
  'Maplewood',
  'Riverside',
  'Oak Hills',
  'Cedar Grove',
  'Fairview',
  'Springdale',
  'Lakeside',
  'Pineforest',
  'Brookhaven',
  'Sunnyvale',
]

export function ServiceArea() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
      <div className="grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-12">
        <div>
          <p className="text-sm font-semibold tracking-wide text-primary uppercase">
            Service area
          </p>
          <h2 className="mt-3 text-balance font-heading text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Proudly serving the whole valley
          </h2>
          <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
            Based locally and ready to help nearby. If you do not see your town
            listed, give us a call — chances are we cover you too.
          </p>

          <ul className="mt-7 grid grid-cols-2 gap-x-4 gap-y-2.5 sm:grid-cols-2">
            {CITIES.map((city) => (
              <li
                key={city}
                className="flex items-center gap-2 text-foreground"
              >
                <MapPin className="size-4 shrink-0 text-primary" />
                <span className="font-medium">{city}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative overflow-hidden rounded-[2rem] shadow-md ring-1 ring-border/60">
          <Image
            src="/service-area-map.png"
            alt="Illustrated map of the valley showing the towns ABC Heating & Cooling serves"
            width={720}
            height={560}
            className="h-full w-full object-cover"
          />
          <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center">
            <span className="flex items-center gap-2 rounded-full bg-card px-4 py-2 text-sm font-semibold text-foreground shadow-lg ring-1 ring-border">
              <MapPin className="size-4 text-primary" />
              Local &amp; nearby
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
