import { useState } from 'react';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { HubGrid } from './components/HubGrid';
import { LegalDialog, type LegalDocType } from './components/LegalDialog';
import { LiquidBackdrop } from './components/LiquidBackdrop';
import { VisionSection } from './components/VisionSection';
import { useTranslation } from 'react-i18next'

export function App() {
  const { t } = useTranslation()
  const [legalDoc, setLegalDoc] = useState<LegalDocType>(null);

  return (
    <>
      <a href="#main-content" className="skip-link">
        {t('zumHauptinhaltSpringen', 'Zum Hauptinhalt springen')}
      </a>

      <LiquidBackdrop />

      <Header />

      <main id="main-content">
        <Hero />
        <HubGrid />
        <VisionSection />
        <ContactSection />
      </main>

      <Footer onOpenLegal={setLegalDoc} />

      <LegalDialog docType={legalDoc} onClose={() => setLegalDoc(null)} />
    </>
  );
}
