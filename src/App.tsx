import { useState } from 'react';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { LocationSection } from './components/LocationSection';
import { Navbar } from './components/Navbar';
import { ProcessAndFaq } from './components/ProcessAndFaq';
import { ClickSpark } from './components/reactbits/ClickSpark';
import { SbiCspSection } from './components/SbiCspSection';
import { ServiceMarquee } from './components/ServiceMarquee';
import { ServiceModal } from './components/ServiceModal';
import { ServicesDirectory } from './components/ServicesDirectory';
import { SpecialDesksBento } from './components/SpecialDesksBento';
import type { ServiceCategoryId, ServiceItem } from './data/services';
import type { Lang } from './data/shopInfo';

export function App() {
  const [lang, setLang] = useState<Lang>('en');
  const [activeCategory, setActiveCategory] = useState<ServiceCategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const handleJumpToCategory = (category: ServiceCategoryId) => {
    setActiveCategory(category);
    setSearchQuery('');
    const el = document.getElementById('services');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <ClickSpark sparkColor="#D95A15" sparkSize={8} sparkRadius={16} sparkCount={7}>
      <div className="min-h-screen bg-paper text-ink">
        <Navbar lang={lang} onLangChange={setLang} />

        <main className="relative z-0">
          <Hero lang={lang} onSelectService={setSelectedService} />
          <ServiceMarquee />
          <ServicesDirectory
            lang={lang}
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onSelectService={setSelectedService}
          />
          <SbiCspSection lang={lang} />
          <SpecialDesksBento lang={lang} onJumpToCategory={handleJumpToCategory} />
          <ProcessAndFaq lang={lang} />
          <LocationSection lang={lang} />
        </main>

        <Footer lang={lang} />

        <ServiceModal
          service={selectedService}
          lang={lang}
          onClose={() => setSelectedService(null)}
        />
      </div>
    </ClickSpark>
  );
}

export default App;
