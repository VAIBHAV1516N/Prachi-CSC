import { ArrowUpRight, FileCheck, Search, X } from 'lucide-react';
import { motion } from 'motion/react';
import { useMemo } from 'react';
import {
  SERVICE_CATEGORIES,
  SERVICES,
  type ServiceCategoryId,
  type ServiceItem,
} from '../data/services';
import type { Lang } from '../data/shopInfo';
import { ScrollReveal } from './reactbits/ScrollReveal';
import { SpotlightCard } from './reactbits/SpotlightCard';

interface ServicesDirectoryProps {
  lang: Lang;
  activeCategory: ServiceCategoryId;
  onCategoryChange: (id: ServiceCategoryId) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSelectService: (service: ServiceItem) => void;
}

export function ServicesDirectory({
  lang,
  activeCategory,
  onCategoryChange,
  searchQuery,
  onSearchChange,
  onSelectService,
}: ServicesDirectoryProps) {
  const filteredServices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SERVICES.filter((item) => {
      const catMatch = activeCategory === 'all' || item.category === activeCategory;
      if (!catMatch) return false;
      if (!q) return true;
      const haystack = [
        item.title.en,
        item.title.mr,
        item.summary.en,
        item.summary.mr,
        item.portal,
        ...item.tags,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [activeCategory, searchQuery]);

  return (
    <section id="services" className="border-b border-ink/10 bg-paper py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <ScrollReveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-civic-saffron">
                01 / {lang === 'en' ? 'Service Directory' : 'सेवा सूची व कागदपत्रे'}
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                {lang === 'en'
                  ? '100+ Online Services & Document Checklists'
                  : '१००+ ऑनलाईन सेवा व लागणारी कागदपत्रे'}
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-ink-soft sm:text-base">
                {lang === 'en'
                  ? 'Search any certificate, govt exam form, banking desk, or licence below. Click any card to open its required documents checklist.'
                  : 'खालील यादीतून हवी असलेली सेवा शोधा किंवा विभागावर क्लिक करा. कागदपत्रांची पूर्ण यादी पाहण्यासाठी कार्डवर क्लिक करा.'}
              </p>
            </div>

            {/* Search Input */}
            <div className="relative w-full lg:w-96">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder={
                  lang === 'en'
                    ? 'Search PAN, 7/12, Caste, SBI, MahaDBT...'
                    : 'सेवा शोधा: पॅन, ७/१२, जात, महाडीबीटी, SBI...'
                }
                aria-label="Search services"
                className="w-full rounded-xl border border-ink/15 bg-white py-3 pl-10 pr-10 text-sm text-ink shadow-hairline placeholder:text-ink-muted focus:border-civic-cobalt focus:outline-none focus:ring-2 focus:ring-civic-cobalt/15"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded p-1 text-ink-muted hover:text-ink"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        </ScrollReveal>

        {/* Category Filter Tabs with Framer Motion layoutId */}
        <div className="mt-8 flex flex-wrap items-center gap-2">
          {SERVICE_CATEGORIES.map((cat) => {
            const active = activeCategory === cat.id;
            const count =
              cat.id === 'all'
                ? SERVICES.length
                : SERVICES.filter((s) => s.category === cat.id).length;

            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onCategoryChange(cat.id)}
                className={`relative shrink-0 rounded-full border px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  active
                    ? 'border-ink text-white'
                    : 'border-ink/12 bg-white text-ink-soft hover:border-ink/30 hover:text-ink'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="service-cat-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 -z-0 rounded-full bg-ink"
                  />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  <span>{cat.label[lang]}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] ${
                      active ? 'bg-white/20 text-white' : 'bg-paper-muted text-ink-muted'
                    }`}
                  >
                    {count}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Service Cards Grid */}
        {filteredServices.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-dashed border-ink/20 bg-white p-10 text-center">
            <p className="font-display text-lg font-semibold text-ink">
              {lang === 'en'
                ? `No exact match for "${searchQuery}"`
                : `"${searchQuery}" साठी थेट परिणाम सापडले नाहीत`}
            </p>
            <p className="mt-1.5 text-sm text-ink-muted">
              {lang === 'en'
                ? 'We handle 100+ custom online applications—try clearing your filter or ask directly on WhatsApp (8956647264).'
                : 'आम्ही १०० पेक्षा जास्त ऑनलाईन सेवा देतो—फिल्टर रीसेट करा किंवा 8956647264 वर WhatsApp वर विचारा.'}
            </p>
            <button
              type="button"
              onClick={() => {
                onCategoryChange('all');
                onSearchChange('');
              }}
              className="mt-4 rounded-full bg-ink px-5 py-2 text-xs font-semibold text-white"
            >
              {lang === 'en' ? 'Show All Services' : 'सर्व सेवा दाखवा'}
            </button>
          </div>
        ) : (
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredServices.map((service) => (
              <SpotlightCard
                key={service.id}
                onClick={() => onSelectService(service)}
                spotlightColor="rgba(22, 66, 155, 0.08)"
                className="group cursor-pointer rounded-2xl border border-ink/12 bg-white p-5 shadow-hairline transition-all duration-200 hover:-translate-y-0.5 hover:border-civic-cobalt/40 hover:shadow-card"
              >
                <div className="flex h-full flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-ink-muted">
                        #{service.code}
                      </span>
                      <span className="rounded-md border border-ink/10 bg-paper px-2 py-0.5 font-mono text-[10px] font-medium text-civic-cobalt">
                        {service.portal}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-lg font-bold leading-snug text-ink transition-colors group-hover:text-civic-cobalt">
                      {service.title[lang]}
                    </h3>
                    <p className="mt-0.5 text-xs font-medium text-ink-muted">
                      {service.title[lang === 'en' ? 'mr' : 'en']}
                    </p>

                    <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                      {service.summary[lang]}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-ink/10 pt-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 text-xs font-medium text-ink-muted">
                        <FileCheck className="h-3.5 w-3.5 text-civic-emerald" />
                        <span>
                          {service.documents[lang].length}{' '}
                          {lang === 'en' ? 'key docs' : 'आवश्यक कागदपत्रे'}
                        </span>
                      </div>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-civic-cobalt">
                        <span>{lang === 'en' ? 'Checklist' : 'यादी पहा'}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
