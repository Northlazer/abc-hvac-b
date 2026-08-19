'use client'

import { useState } from 'react'
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react'

const REVIEWS = [
  {
    name: 'Sarah M.',
    location: 'Maplewood',
    quote:
      'Our AC died during a heat wave and ABC had a tech out within two hours. He was friendly, explained everything, and had us cool again by dinner. Lifesavers!',
  },
  {
    name: 'James T.',
    location: 'Riverside',
    quote:
      'Got quotes from three companies for a new furnace. ABC was the most honest, no pushy upsell, and the financing made it easy. Install crew was spotless and professional.',
  },
  {
    name: 'Priya K.',
    location: 'Oak Hills',
    quote:
      'We signed up for their maintenance plan two years ago and have not had a single surprise breakdown since. Worth every penny for the peace of mind.',
  },
  {
    name: 'Marcus D.',
    location: 'Cedar Grove',
    quote:
      'Called at 11pm on a Sunday with no heat and a newborn at home. A real person answered and a tech arrived within the hour. I cannot recommend them enough.',
  },
  {
    name: 'Linda R.',
    location: 'Fairview',
    quote:
      'Fair pricing, on time, and they cleaned up after themselves. This is how every home service company should operate. We are customers for life.',
  },
]

export function Testimonials() {
  const [index, setIndex] = useState(0)

  const prev = () => setIndex((i) => (i === 0 ? REVIEWS.length - 1 : i - 1))
  const next = () => setIndex((i) => (i === REVIEWS.length - 1 ? 0 : i + 1))
  const active = REVIEWS[index]

  return (
    <section id="reviews" className="scroll-mt-24 bg-secondary/50">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold tracking-wide text-primary uppercase">
            Reviews
          </p>
          <h2 className="mt-3 text-balance font-heading text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Loved by neighbors across the valley
          </h2>
          <div className="mt-4 flex items-center justify-center gap-2">
            <span className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-5 fill-primary text-primary" />
              ))}
            </span>
            <span className="text-sm font-medium text-muted-foreground">
              4.9 average from 600+ reviews
            </span>
          </div>
        </div>

        {/* Featured carousel */}
        <div className="mx-auto mt-10 max-w-3xl">
          <div className="relative rounded-3xl bg-card p-8 shadow-sm ring-1 ring-border/70 sm:p-10">
            <Quote className="size-10 text-primary/20" />
            <p className="mt-4 text-pretty text-xl leading-relaxed font-medium text-foreground sm:text-2xl">
              {active.quote}
            </p>
            <div className="mt-6 flex items-center gap-3">
              <span className="flex size-11 items-center justify-center rounded-full bg-primary/12 font-heading text-sm font-bold text-primary">
                {active.name.charAt(0)}
              </span>
              <div className="leading-tight">
                <p className="font-heading font-bold text-foreground">
                  {active.name}
                </p>
                <p className="text-sm text-muted-foreground">
                  {active.location}
                </p>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="mt-6 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous review"
              className="flex size-11 items-center justify-center rounded-full bg-card text-foreground shadow-sm ring-1 ring-border transition-colors hover:bg-muted"
            >
              <ChevronLeft className="size-5" />
            </button>
            <div className="flex gap-2">
              {REVIEWS.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Go to review ${i + 1}`}
                  className={`h-2 rounded-full transition-all ${
                    i === index ? 'w-6 bg-primary' : 'w-2 bg-border'
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={next}
              aria-label="Next review"
              className="flex size-11 items-center justify-center rounded-full bg-card text-foreground shadow-sm ring-1 ring-border transition-colors hover:bg-muted"
            >
              <ChevronRight className="size-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
