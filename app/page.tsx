import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { HowItWorks } from '@/components/how-it-works'
import { Services } from '@/components/services'
import { WhyUs } from '@/components/why-us'
import { PricingCallout } from '@/components/pricing-callout'
import { Testimonials } from '@/components/testimonials'
import { ServiceArea } from '@/components/service-area'
import { ContactForm } from '@/components/contact-form'
import { SiteFooter } from '@/components/site-footer'
import { FloatingCallButton } from '@/components/floating-call-button'

export default function Page() {
  return (
    <div className="min-h-dvh bg-background">
      <SiteHeader />
      <main className="pb-20 lg:pb-0">
        <Hero />
        <HowItWorks />
        <Services />
        <WhyUs />
        <PricingCallout />
        <Testimonials />
        <ServiceArea />
        <ContactForm />
      </main>
      <SiteFooter />
      <FloatingCallButton />
    </div>
  )
}
