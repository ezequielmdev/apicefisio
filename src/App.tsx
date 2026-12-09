import { MotionConfig } from 'framer-motion';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { Structure } from './components/Structure';
import { Team } from './components/Team';
import { Differentials } from './components/Differentials';
import { Scheduling } from './components/Scheduling';
import { FAQ } from './components/FAQ';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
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
      </div>
    </MotionConfig>
  );
}

export default App;
