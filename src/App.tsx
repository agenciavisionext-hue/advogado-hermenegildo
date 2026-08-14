import React from 'react';
import { Header } from './components/Header';
import { Hero } from './sections/Hero';
import { Highlights } from './sections/Highlights';
import { About } from './sections/About';
import { PracticeAreas } from './sections/PracticeAreas';
import { LawyerProfile } from './sections/LawyerProfile';
import { OfficeGallery } from './sections/OfficeGallery';
import { LocationSection } from './sections/LocationSection';
import { ContactSection } from './sections/ContactSection';
import { Footer } from './components/Footer';
import { WhatsAppFloatingButton } from './components/WhatsAppFloatingButton';

export const App: React.FC = () => {
  return (
    <div className="app-layout">
      <Header />
      <main id="main-content">
        <Hero />
        <Highlights />
        <About />
        <PracticeAreas />
        <LawyerProfile />
        <OfficeGallery />
        <LocationSection />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppFloatingButton />
    </div>
  );
};

export default App;
