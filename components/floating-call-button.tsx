import { Phone } from 'lucide-react'

export function FloatingCallButton() {
  return (
    <a
      href="tel:+15551234567"
      className="fixed inset-x-4 bottom-4 z-50 flex items-center justify-center gap-2.5 rounded-full bg-primary px-6 py-4 font-heading text-base font-bold text-primary-foreground shadow-lg shadow-primary/30 ring-1 ring-primary/50 lg:hidden"
      aria-label="Call ABC Heating and Cooling now for emergency service"
    >
      <span className="relative flex size-2.5">
        <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary-foreground/70" />
        <span className="relative inline-flex size-2.5 rounded-full bg-primary-foreground" />
      </span>
      <Phone className="size-5" />
      Call Now — 24/7 Emergency
    </a>
  )
}
