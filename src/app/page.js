import Hero from '@/components/home/Hero';
import FeaturedProjects from '@/components/home/FeaturedProjects';
import AboutPreview from '@/components/home/AboutPreview';
import SkillsSection from '@/components/home/SkillsSection';
import ExperiencePreview from '@/components/home/ExperiencePreview';
import ServicesSection from '@/components/home/ServicesSection';
import TestimonialsSection from '@/components/home/TestimonialsSection';
import ContactCTA from '@/components/home/ContactCTA';

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedProjects />
      <AboutPreview />
      <SkillsSection />
      <ExperiencePreview />
      <ServicesSection />
      <TestimonialsSection />
      <ContactCTA />
    </>
  );
}
