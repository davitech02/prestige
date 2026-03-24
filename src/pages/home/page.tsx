import Navbar from '../../components/feature/Navbar';
import Footer from '../../components/feature/Footer';
import HeroSection from './components/HeroSection';
import TrustBar from './components/TrustBar';
import ServicesSection from './components/ServicesSection';
import CtaStrip from './components/CtaStrip';
import AboutSection from './components/AboutSection';
import ContactSection from './components/ContactSection';
import ServiceAreaSection from './components/ServiceAreaSection';
import QuoteForm from './components/QuoteForm';

export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <TrustBar />
      <ServicesSection />
      <CtaStrip />
      <AboutSection />
      <ContactSection />
      <ServiceAreaSection />
      <QuoteForm />
      <Footer />
    </main>
  );
}
