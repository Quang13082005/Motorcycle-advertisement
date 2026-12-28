import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { MobileContactBar } from './components/layout/MobileContactBar';
import { HeroSection } from './components/sections/HeroSection';
import { VehicleSection } from './components/sections/VehicleSection';
import { AboutSection } from './components/sections/AboutSection';
import { BenefitsSection } from './components/sections/BenefitsSection';
import { ProcessSection } from './components/sections/ProcessSection';
import { PolicySection } from './components/sections/PolicySection';
import { FAQSection } from './components/sections/FAQSection';
import { ContactSection } from './components/sections/ContactSection';

export function App() {
  return (
    <div className="td-app">
      <a href="#main-content" className="td-skip-link">
        Chuyển tới nội dung chính
      </a>

      <Header />

      <main id="main-content">
        <HeroSection />
        <VehicleSection />
        <AboutSection />
        <BenefitsSection />
        <ProcessSection />
        <PolicySection />
        <FAQSection />
        <ContactSection />
      </main>

      <Footer />
      <MobileContactBar />
    </div>
  );
}

export default App;
