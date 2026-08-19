'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Phone, Mail, Clock, CheckCircle2 } from 'lucide-react'

const SERVICES = [
  'AC Repair',
  'Heating Installation',
  'Maintenance Plan',
  'Emergency Service',
  'New System Quote',
  'Other',
]

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="contact" className="scroll-mt-24 bg-secondary/50">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-12">
          {/* Left: info */}
          <div>
            <p className="text-sm font-semibold tracking-wide text-primary uppercase">
              Get in touch
            </p>
            <h2 className="mt-3 text-balance font-heading text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              Request your free quote
            </h2>
            <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
              Tell us what is going on and we will get right back to you —
              usually within the hour during business hours.
            </p>

            <div className="mt-8 flex flex-col gap-4">
              <a
                href="tel:+15551234567"
                className="flex items-center gap-4 rounded-2xl bg-card p-4 shadow-sm ring-1 ring-border/70 transition-colors hover:bg-muted"
              >
                <span className="flex size-11 items-center justify-center rounded-xl bg-primary/12 text-primary">
                  <Phone className="size-5" />
                </span>
                <span>
                  <span className="block text-sm text-muted-foreground">
                    Call us
                  </span>
                  <span className="font-heading font-bold text-foreground">
                    (555) 123-4567
                  </span>
                </span>
              </a>
              <a
                href="mailto:hello@abccomfort.com"
                className="flex items-center gap-4 rounded-2xl bg-card p-4 shadow-sm ring-1 ring-border/70 transition-colors hover:bg-muted"
              >
                <span className="flex size-11 items-center justify-center rounded-xl bg-primary/12 text-primary">
                  <Mail className="size-5" />
                </span>
                <span>
                  <span className="block text-sm text-muted-foreground">
                    Email us
                  </span>
                  <span className="font-heading font-bold text-foreground">
                    hello@abccomfort.com
                  </span>
                </span>
              </a>
              <div className="flex items-center gap-4 rounded-2xl bg-card p-4 shadow-sm ring-1 ring-border/70">
                <span className="flex size-11 items-center justify-center rounded-xl bg-primary/12 text-primary">
                  <Clock className="size-5" />
                </span>
                <span>
                  <span className="block text-sm text-muted-foreground">
                    Hours
                  </span>
                  <span className="font-heading font-bold text-foreground">
                    Mon–Sat 7am–8pm · 24/7 emergencies
                  </span>
                </span>
              </div>
            </div>
          </div>

          {/* Right: form */}
          <div className="rounded-[2rem] bg-card p-6 shadow-sm ring-1 ring-border/70 sm:p-8">
            {submitted ? (
              <div className="flex h-full min-h-72 flex-col items-center justify-center text-center">
                <span className="flex size-16 items-center justify-center rounded-full bg-primary/12 text-primary">
                  <CheckCircle2 className="size-8" />
                </span>
                <h3 className="mt-5 font-heading text-2xl font-bold text-foreground">
                  Thank you!
                </h3>
                <p className="mt-2 max-w-sm text-muted-foreground">
                  Your request is in. A member of our team will reach out
                  shortly. For urgent issues, please call{' '}
                  <a
                    href="tel:+15551234567"
                    className="font-semibold text-primary"
                  >
                    (555) 123-4567
                  </a>
                  .
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="name">Full name</Label>
                    <Input
                      id="name"
                      name="name"
                      required
                      autoComplete="name"
                      placeholder="Jane Doe"
                      className="h-11 rounded-xl"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="phone">Phone</Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      autoComplete="tel"
                      placeholder="(555) 123-4567"
                      className="h-11 rounded-xl"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@email.com"
                    className="h-11 rounded-xl"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <Label htmlFor="service">Service needed</Label>
                  <select
                    id="service"
                    name="service"
                    required
                    defaultValue=""
                    className="h-11 w-full rounded-xl border border-input bg-background px-3 text-sm text-foreground outline-none transition-colors focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
                  >
                    <option value="" disabled>
                      Select a service…
                    </option>
                    {SERVICES.map((service) => (
                      <option key={service} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-2">
                  <Label htmlFor="message">How can we help?</Label>
                  <Textarea
                    id="message"
                    name="message"
                    rows={4}
                    placeholder="Tell us a bit about what is going on…"
                    className="rounded-xl"
                  />
                </div>

                <Button
                  type="submit"
                  className="h-13 rounded-full text-base font-semibold shadow-md shadow-primary/20"
                >
                  Request Free Quote
                </Button>
                <p className="text-center text-xs text-muted-foreground">
                  By submitting, you agree to be contacted about your request.
                  No spam, ever.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
