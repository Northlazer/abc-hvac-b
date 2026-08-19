'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Phone, Menu, X, Wind } from 'lucide-react'

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
]

const PHONE_DISPLAY = '(555) 123-4567'
const PHONE_HREF = 'tel:+15551234567'

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-20">
        {/* Logo */}
        <a href="#top" className="flex items-center gap-2.5">
          <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
            <Wind className="size-5" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-heading text-base font-extrabold tracking-tight text-foreground sm:text-lg">
              ABC Heating &amp; Cooling
            </span>
            <span className="text-[11px] font-medium text-muted-foreground">
              Comfort you can count on
            </span>
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={PHONE_HREF}
            className="flex items-center gap-2 text-sm font-semibold text-foreground transition-colors hover:text-primary"
          >
            <Phone className="size-4 text-primary" />
            {PHONE_DISPLAY}
          </a>
          <Button
            nativeButton={false}
            className="h-11 rounded-full px-5 text-sm font-semibold shadow-sm"
            render={<a href="#contact" />}
          >
            Get Free Quote
          </Button>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex size-10 items-center justify-center rounded-lg text-foreground lg:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-border/60 bg-background lg:hidden">
          <nav className="mx-auto flex max-w-6xl flex-col px-4 py-3 sm:px-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-2 py-3 text-base font-medium text-foreground transition-colors hover:bg-muted"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-2 border-t border-border/60 pt-3">
              <a
                href={PHONE_HREF}
                className="flex items-center gap-2 px-2 py-2 text-base font-semibold text-foreground"
              >
                <Phone className="size-4 text-primary" />
                {PHONE_DISPLAY}
              </a>
              <Button
                nativeButton={false}
                className="h-12 rounded-full text-base font-semibold"
                render={<a href="#contact" onClick={() => setOpen(false)} />}
              >
                Get Free Quote
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
