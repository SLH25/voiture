import { CTASection } from '@/components/home/CTASection'
import { Experience } from '@/components/home/Experience'
import { FeaturedVehicles } from '@/components/home/FeaturedVehicles'
import { Hero } from '@/components/home/Hero'
import { HowItWorks } from '@/components/home/HowItWorks'
import { StatsStrip } from '@/components/home/StatsStrip'
import { Testimonials } from '@/components/home/Testimonials'
import { WhyChooseUs } from '@/components/home/WhyChooseUs'
import { site } from '@/config/site'
import { usePageMeta } from '@/hooks/usePageMeta'

export function Home() {
  usePageMeta({
    title: `${site.name} — Location de voiture premium`,
    description: site.description,
  })

  return (
    <>
      <Hero />
      <StatsStrip />
      <Experience />
      <FeaturedVehicles />
      <WhyChooseUs />
      <HowItWorks />
      <Testimonials />
      <CTASection />
    </>
  )
}
