import { Wind, Phone, Mail, MapPin } from 'lucide-react'

const NAV = [
  { label: 'Services', href: '#services' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
]

const SOCIALS = [
  { label: 'Facebook', src: '/social/facebook.svg' },
  { label: 'Instagram', src: '/social/instagram.svg' },
  { label: 'X', src: '/social/x.svg' },
]

const HOURS = [
  { day: 'Mon – Fri', time: '7:00am – 8:00pm' },
  { day: 'Saturday', time: '8:00am – 6:00pm' },
  { day: 'Sunday', time: 'Emergency only' },
]

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 bg-background">
      <div className="mx-auto max-w-6xl px-4 pt-14 pb-28 sm:px-6 lg:pb-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5">
              <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <Wind className="size-5" />
              </span>
              <span className="font-heading text-base font-extrabold tracking-tight text-foreground">
                ABC Heating &amp; Cooling
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Locally owned heating and cooling experts keeping the valley
              comfortable for over 20 years.
            </p>
            <div className="mt-5 flex gap-3">
              {SOCIALS.map((social) => (
                <a
                  key={social.label}
                  href="#"
                  aria-label={`ABC Heating & Cooling on ${social.label}`}
                  className="group flex size-10 items-center justify-center rounded-full bg-muted transition-colors hover:bg-primary"
                >
                  <span
                    aria-hidden
                    className="size-4 bg-foreground transition-colors group-hover:bg-primary-foreground"
                    style={{
                      maskImage: `url(${social.src})`,
                      WebkitMaskImage: `url(${social.src})`,
                      maskRepeat: 'no-repeat',
                      WebkitMaskRepeat: 'no-repeat',
                      maskSize: 'contain',
                      WebkitMaskSize: 'contain',
                      maskPosition: 'center',
                      WebkitMaskPosition: 'center',
                    }}
                  />
                </a>
              ))}
            </div>
          </div>

          {/* Explore */}
          <div>
            <h3 className="font-heading text-sm font-bold text-foreground">
              Explore
            </h3>
            <ul className="mt-4 flex flex-col gap-2.5">
              {NAV.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-heading text-sm font-bold text-foreground">
              Contact
            </h3>
            <ul className="mt-4 flex flex-col gap-3">
              <li>
                <a
                  href="tel:+15551234567"
                  className="flex items-center gap-2.5 text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  <Phone className="size-4 text-primary" />
                  (555) 123-4567
                </a>
              </li>
              <li>
                <a
                  href="mailto:hello@abccomfort.com"
                  className="flex items-center gap-2.5 text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  <Mail className="size-4 text-primary" />
                  hello@abccomfort.com
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-sm text-muted-foreground">
                <MapPin className="mt-0.5 size-4 shrink-0 text-primary" />
                123 Comfort Lane, Maplewood
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="font-heading text-sm font-bold text-foreground">
              Business hours
            </h3>
            <ul className="mt-4 flex flex-col gap-2.5">
              {HOURS.map((h) => (
                <li
                  key={h.day}
                  className="flex items-center justify-between gap-2 text-sm"
                >
                  <span className="text-muted-foreground">{h.day}</span>
                  <span className="font-medium text-foreground">{h.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-border/60 pt-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} ABC Heating &amp; Cooling. All
            rights reserved.
          </p>
          <p>Licensed &amp; Insured · License #HVAC-0098231 · EPA Certified</p>
        </div>
      </div>
    </footer>
  )
}
