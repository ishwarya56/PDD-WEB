import { Hero } from '@/components/hero';
import { FeaturesSection } from '@/components/features-section';
import { HowItWorks } from '@/components/how-it-works';
import { Testimonials } from '@/components/testimonials';
import { FAQ } from '@/components/faq';
import { ContactSection } from '@/components/contact-section';

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-text">
      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute -top-28 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-gradient-to-br from-[#C084FC] via-[#EC4899] to-[#F472B6] opacity-30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 right-10 h-72 w-72 rounded-full bg-gradient-to-br from-[#A855F7] to-[#F9A8D4] opacity-25 blur-3xl" />
        <div className="relative px-6 py-10 md:px-14">
          <Hero />
          <FeaturesSection />
          <HowItWorks />
          <Testimonials />
          <FAQ />
          <ContactSection />
        </div>
      </div>
    </main>
  );
}
