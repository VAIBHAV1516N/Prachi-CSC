import {
  ArrowDownRight,
  ArrowUpRight,
  CheckCircle2,
  FileCheck2,
  MapPin,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { SERVICES, type ServiceItem } from '../data/services';
import { buildWhatsAppLink, SHOP_INFO, type Lang } from '../data/shopInfo';
import { BlurText } from './reactbits/BlurText';
import { DecryptedText } from './reactbits/DecryptedText';
import { DotGrid } from './reactbits/DotGrid';
import { Magnet } from './reactbits/Magnet';
import { ShinyText } from './reactbits/ShinyText';
import { TiltedCard } from './reactbits/TiltedCard';

interface HeroProps {
  lang: Lang;
  onSelectService: (service: ServiceItem) => void;
}

const HERO_QUICK_CHIPS: Record<string, Record<Lang, string>> = {
  'pan-card': { en: 'PAN Card', mr: 'पॅन कार्ड' },
  'aaple-sarkar-certificates': { en: 'Income & Caste', mr: 'उत्पन्न व जात' },
  'mahadbt-scholarship': { en: 'MahaDBT', mr: 'महाडीबीटी' },
  'sbi-aeps-cash': { en: 'SBI AePS Cash', mr: 'SBI रोख रक्कम' },
  'police-verification': { en: 'Police Verification', mr: 'पोलीस व्हेरीफिकेशन' },
  'shop-act': { en: 'Shop Act Licence', mr: 'शॉप अ‍ॅक्ट' },
};

const HERO_QUICK_IDS = Object.keys(HERO_QUICK_CHIPS);

export function Hero({ lang, onSelectService }: HeroProps) {
  const quickServices = SERVICES.filter((s) => HERO_QUICK_IDS.includes(s.id));
  const [activeId, setActiveId] = useState(quickServices[0]?.id ?? 'pan-card');
  const activeService = quickServices.find((s) => s.id === activeId) ?? quickServices[0];

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-ink/10 bg-paper bg-arch-grid"
    >
      {/* Interactive React Bits DotGrid */}
      <DotGrid
        className="absolute inset-0 h-full w-full opacity-75"
        baseColor="rgba(18, 21, 28, 0.11)"
        activeColor="rgba(22, 66, 155, 0.55)"
        gap={30}
        dotSize={1.4}
        proximity={125}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 lg:pb-24 lg:pt-16">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Editorial Typography & Core Actions */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white/90 px-3.5 py-1.5 shadow-hairline backdrop-blur-sm">
              <MapPin className="h-3.5 w-3.5 text-civic-saffron" />
              <ShinyText className="font-mono text-[11px] font-semibold uppercase tracking-wider sm:text-xs">
                {lang === 'en'
                  ? 'Main Road, Ghodgaon · Tal. Chopda · PIN 425108'
                  : 'मेन रोड, घोडगाव · ता. चोपडा · पिन ४२५१०८'}
              </ShinyText>
            </div>

            <div className="mt-6">
              {lang === 'en' ? (
                <h1 className="font-display text-4xl font-bold leading-[1.05] tracking-tight text-ink sm:text-5xl lg:text-[3.65rem]">
                  <BlurText text="All Citizen, Govt &" delay={40} />
                  <span className="mt-1 flex flex-wrap items-baseline gap-x-3">
                    <span className="font-serif text-5xl font-normal italic text-civic-cobalt sm:text-6xl lg:text-[4.25rem]">
                      SBI Banking
                    </span>
                    <BlurText text="Services" delay={55} />
                  </span>
                  <BlurText text="Under One Roof." delay={45} />
                </h1>
              ) : (
                <h1 className="font-display text-3xl font-bold leading-[1.18] tracking-tight text-ink sm:text-5xl">
                  <BlurText text="सर्व शासकीय दाखले," delay={40} />
                  <span className="mt-1 flex flex-wrap items-baseline gap-x-3">
                    <span className="text-civic-cobalt">SBI बँकिंग</span>
                    <BlurText text="व ऑनलाईन अर्ज —" delay={50} />
                  </span>
                  <BlurText text="घोडगावमध्ये एकाच ठिकाणी." delay={45} />
                </h1>
              )}
            </div>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-soft sm:text-lg">
              {lang === 'en'
                ? 'Welcome to Prachi Online Services (Prop. Akash Barela). Explore 100+ verified online services across CSC Digital India, Aaple Sarkar certificates, MahaDBT scholarships, government job forms, and our official SBI Customer Service Point — check required documents before you visit.'
                : 'प्राची ऑनलाईन सर्व्हिसेस (प्रोप्रा. आकाश बारेला) मध्ये स्वागत आहे. CSC डिजिटल इंडिया, आपले सरकार दाखले, महाडीबीटी शिष्यवृत्ती, सरकारी नोकरी अर्ज आणि SBI ग्राहक सेवा केंद्राच्या १००+ सेवांची माहिती व लागणारी कागदपत्रे येथे तपासा.'}
            </p>

            {/* Primary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Magnet strength={0.18}>
                <a
                  href="#services"
                  className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-white shadow-card transition-all hover:bg-civic-cobalt"
                >
                  <span>
                    {lang === 'en' ? 'Explore All Services' : 'सर्व सेवा व कागदपत्रे पहा'}
                  </span>
                  <ArrowDownRight className="h-4 w-4" />
                </a>
              </Magnet>

              <Magnet strength={0.16}>
                <a
                  href={buildWhatsAppLink(
                    lang === 'mr'
                      ? 'नमस्कार आकाश जी, मला ऑनलाईन सेवेबद्दल माहिती हवी आहे.'
                      : 'Namaskar Akash ji, I want to enquire about a service at Prachi Online Services.'
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-ink/20 bg-white px-5 py-3.5 text-sm font-semibold text-ink shadow-hairline transition-colors hover:border-civic-cobalt hover:text-civic-cobalt"
                >
                  <MessageCircle className="h-4 w-4 text-civic-emerald" />
                  <span>WhatsApp: {SHOP_INFO.phonePrimary}</span>
                </a>
              </Magnet>

              <a
                href={SHOP_INFO.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-semibold text-ink-soft underline decoration-ink/25 underline-offset-4 transition-colors hover:text-ink"
              >
                <span>{lang === 'en' ? 'Open Map Pin' : 'गुगल मॅप लोकेशन'}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            {/* Grounded Credential Badges */}
            <div className="mt-10 grid grid-cols-2 gap-3 border-t border-ink/10 pt-6 sm:grid-cols-4">
              {SHOP_INFO.affiliations.map((item) => (
                <div
                  key={item.en}
                  className="rounded-xl border border-ink/10 bg-white/80 px-3 py-2.5 backdrop-blur-sm"
                >
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-civic-cobalt">
                    <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
                    <span>{lang === 'en' ? 'Verified Desk' : 'अधिकृत केंद्र'}</span>
                  </div>
                  <p className="mt-1 text-xs font-semibold text-ink sm:text-sm">
                    {item[lang]}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Tilted Interactive Quick Document Counter Card */}
          <div className="lg:col-span-5">
            <TiltedCard maxTilt={3.5}>
              <div className="overflow-hidden rounded-2xl border border-ink/15 bg-white shadow-elevated">
                {/* Card Top Terminal Strip */}
                <div className="flex items-center justify-between border-b border-ink/10 bg-paper-muted px-5 py-3">
                  <div className="flex items-center gap-2">
                    <FileCheck2 className="h-4 w-4 text-civic-saffron" />
                    <span className="font-mono text-xs font-semibold uppercase tracking-wider text-ink">
                      {lang === 'en' ? 'Quick Document Check' : 'तात्काळ कागदपत्रे तपासणी'}
                    </span>
                  </div>
                  <span className="rounded-md bg-ink px-2 py-0.5 font-mono text-[10px] font-medium text-white">
                    <DecryptedText text="PIN 425108" />
                  </span>
                </div>

                <div className="p-5 sm:p-6">
                  <p className="text-xs font-medium text-ink-muted">
                    {lang === 'en'
                      ? 'Select a popular service to see what to bring before visiting:'
                      : 'येण्यापूर्वी कोणती कागदपत्रे सोबत आणावीत ते पाहण्यासाठी सेवा निवडा:'}
                  </p>

                  {/* Quick Selector Chips */}
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {quickServices.map((service) => {
                      const isSelected = service.id === activeService.id;
                      return (
                        <button
                          key={service.id}
                          type="button"
                          onClick={() => setActiveId(service.id)}
                          className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-all ${
                            isSelected
                              ? 'border-civic-cobalt bg-civic-cobalt text-white shadow-sm'
                              : 'border-ink/12 bg-paper text-ink-soft hover:border-ink/30 hover:text-ink'
                          }`}
                        >
                          {HERO_QUICK_CHIPS[service.id]?.[lang] ?? service.title[lang]}
                        </button>
                      );
                    })}
                  </div>

                  {/* Animated Document Preview */}
                  <div className="mt-5 min-h-[215px] rounded-xl border border-ink/10 bg-paper p-4">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeService.id + lang}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.2 }}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-civic-saffron">
                              {activeService.portal}
                            </span>
                            <h2 className="mt-0.5 font-display text-base font-bold text-ink">
                              {activeService.title[lang]}
                            </h2>
                          </div>
                          <span className="rounded border border-ink/15 bg-white px-2 py-0.5 font-mono text-[11px] font-semibold text-ink-soft">
                            #{activeService.code}
                          </span>
                        </div>

                        <ul className="mt-3.5 space-y-2">
                          {activeService.documents[lang].slice(0, 4).map((doc) => (
                            <li
                              key={doc}
                              className="flex items-start gap-2 text-xs leading-snug text-ink-soft sm:text-[13px]"
                            >
                              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-civic-emerald" />
                              <span>{doc}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="mt-4 flex items-center justify-between border-t border-ink/10 pt-3">
                          <button
                            type="button"
                            onClick={() => onSelectService(activeService)}
                            className="text-xs font-semibold text-civic-cobalt hover:underline"
                          >
                            {lang === 'en'
                              ? 'Open interactive checklist →'
                              : 'पूर्ण यादी व माहिती पहा →'}
                          </button>
                          <a
                            href={buildWhatsAppLink(
                              `Namaskar, mala "${activeService.title.en}" sathi documents & timing confirm karaychi aahe.`
                            )}
                            target="_blank"
                            rel="noreferrer"
                            className="font-mono text-[11px] font-semibold text-civic-emerald hover:underline"
                          >
                            WhatsApp ↗
                          </a>
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  {/* Verified CSP Telemetry Footer */}
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-ink/10 pt-3 font-mono text-[11px] text-ink-muted">
                    <span>
                      SBI CSP: <strong className="text-ink"><DecryptedText text="16376884" /></strong>
                    </span>
                    <span>
                      BRANCH: <strong className="text-ink">LASUR (08718)</strong>
                    </span>
                    <span>
                      PROP: <strong className="text-ink">AKASH BARELA</strong>
                    </span>
                  </div>
                </div>
              </div>
            </TiltedCard>
          </div>
        </div>
      </div>
    </section>
  );
}
