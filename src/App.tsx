import { useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import { LgpdProvider } from './context/LgpdContext';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { FloatingWhatsApp } from './components/layout/FloatingWhatsApp';
import { MobileQuickBar } from './components/layout/MobileQuickBar';
import { CookieBanner } from './components/legal/CookieBanner';
import { PrivacyModal } from './components/legal/PrivacyModal';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { Services } from './components/sections/Services';
import { Structure } from './components/sections/Structure';
import { Team } from './components/sections/Team';
import { Differentials } from './components/sections/Differentials';
import { Scheduling } from './components/sections/Scheduling';
import { FAQ } from './components/sections/FAQ';
import { Contact } from './components/sections/Contact';
import { initContentProtection } from './utils/contentProtection';

export function App() {
  useEffect(() => {
    return initContentProtection();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <LgpdProvider>
        <div className="min-h-screen flex flex-col bg-white text-ink">
          <Header />

          <main className="flex-1">
            <Hero />
            <About />
            <Services />
            <Structure />
            <Team />
            <Differentials />
            <Scheduling />
            <FAQ />
            <Contact />
          </main>

          <Footer />
          <FloatingWhatsApp />
          <MobileQuickBar />
          <CookieBanner />
          <PrivacyModal />
        </div>
      </LgpdProvider>
    </MotionConfig>
  );
}

export default App;
