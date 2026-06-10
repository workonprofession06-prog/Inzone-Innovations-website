import Layout from '@/components/Layout/Layout';
import HeroSection from '@/components/Home/HeroSection';
import ServicesSection from '@/components/Home/ServicesSection';
import AboutSection from '@/components/Home/AboutSection';
import PortfolioSection from '@/components/Home/PortfolioSection';
import DesigningSection from '@/components/Home/DesigningSection';
import ProcessSection from '@/components/Home/ProcessSection';
import TestimonialSection from '@/components/Home/TestimonialSection';
import NewsletterSection from '@/components/Home/NewsletterSection';

const Index = () => {
  return (
    <Layout>
      <HeroSection />
      <ServicesSection />
      <AboutSection />
      <PortfolioSection />
      <DesigningSection />
      <ProcessSection />
      <TestimonialSection />
      <NewsletterSection />
    </Layout>
  );
};

export default Index;
