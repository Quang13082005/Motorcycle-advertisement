import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { MobileContactBar } from './components/layout/MobileContactBar';
import { HeroSection } from './components/sections/HeroSection';
import { VehicleSection } from './components/sections/VehicleSection';
import { AboutSection } from './components/sections/AboutSection';
import { BenefitsSection } from './components/sections/BenefitsSection';
import { ProcessSection } from './components/sections/ProcessSection';
import { PolicySection } from './components/sections/PolicySection';
import { GuidesSection } from './components/sections/GuidesSection';
import { FAQSection } from './components/sections/FAQSection';
import { ContactSection } from './components/sections/ContactSection';
import { GuideDetailPage } from './components/pages/GuideDetailPage';
import { getGuideByPathname } from './data/guides';

interface AppProps {
  pathname?: string;
}

export function App({ pathname = '/' }: AppProps) {
  const activeGuide = getGuideByPathname(pathname);
  const isSubpage = Boolean(activeGuide);

  return (
    <div className="td-app">
      <a href="#main-content" className="td-skip-link">
        Chuyển tới nội dung chính
      </a>

      <Header isSubpage={isSubpage} />

      <main id="main-content">
        {activeGuide ? (
          <GuideDetailPage guide={activeGuide} />
        ) : (
          <>
            <HeroSection />
            <VehicleSection />
            <AboutSection />
            <BenefitsSection />
            <ProcessSection />
            <PolicySection />
            <GuidesSection />
            <FAQSection />
            <ContactSection />
          </>
        )}
      </main>

      <Footer isSubpage={isSubpage} />
      <MobileContactBar />
    </div>
  );
}

export default App;
