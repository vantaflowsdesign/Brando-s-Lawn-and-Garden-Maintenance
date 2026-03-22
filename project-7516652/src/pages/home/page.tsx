import Hero from './components/Hero';
import Services from './components/Services';
import BeforeAfter from './components/BeforeAfter';
import Contact from './components/Contact';
import FAQ from './components/FAQ';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import SEOHead from '../../components/feature/SEOHead';

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <SEOHead />
      <Hero />
      <Services />
      <BeforeAfter />
      <Contact />
      <FAQ />
      <Testimonials />
      <Footer />
    </div>
  );
}
