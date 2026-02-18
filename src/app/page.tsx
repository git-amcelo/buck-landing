import { Navbar } from '@/components/navbar';
import { HeroSection } from '@/components/sections/hero';
import { FeaturesSection } from '@/components/sections/features';
import { ShowcaseSection } from '@/components/sections/showcase';
import { ReviewsSection } from '@/components/sections/reviews';
import { ContactSection } from '@/components/sections/contact';
import { Footer } from '@/components/sections/footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-primary/20 selection:text-primary">
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <ShowcaseSection />
      <ReviewsSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
