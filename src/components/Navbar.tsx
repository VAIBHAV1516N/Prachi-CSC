import { MapPin, Menu, MessageCircle, Phone, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { buildWhatsAppLink, SHOP_INFO, type Lang } from '../data/shopInfo';
import { BrandLogo } from './BrandLogo';
import { Magnet } from './reactbits/Magnet';

interface NavbarProps {
  lang: Lang;
  onLangChange: (lang: Lang) => void;
}

export function Navbar({ lang, onLangChange }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { href: '#services', label: { en: 'Services', mr: 'सर्व सेवा' } },
    { href: '#sbi-csp', label: { en: 'SBI Banking', mr: 'SBI केंद्र' } },
    { href: '#desks', label: { en: 'Special Desks', mr: 'विशेष विभाग' } },
    { href: '#faq', label: { en: 'FAQ', mr: 'प्रश्नोत्तरे' } },
    { href: '#location', label: { en: 'Visit & Map', mr: 'पत्ता व नकाशा' } },
  ];

  const whatsappHref = buildWhatsAppLink(
    lang === 'mr'
      ? 'नमस्कार आकाश जी, मला प्राची ऑनलाईन सर्व्हिसेस बद्दल माहिती हवी आहे.'
      : 'Namaskar Akash ji, I would like information about a service at Prachi Online Services.'
  );

  return (
    <header className="sticky top-0 z-50 w-full isolate">
      {/* Top Civic Utility Strip */}
      <div className="border-b border-ink/10 bg-ink-night text-white/90 text-[11px] sm:text-xs">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-1.5 sm:px-6">
          <div className="flex items-center gap-2 font-mono tracking-tight">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400" />
            <span>CSC · AAPLE SARKAR · SBI CSP ({SHOP_INFO.sbiCsp.cspCode})</span>
          </div>
          <div className="flex items-center gap-4 text-white/80">
            <a
              href={SHOP_INFO.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-1 hover:text-white md:inline-flex"
            >
              <MapPin className="h-3 w-3 text-civic-marigold" />
              <span>Main Road, Ghodgaon, Tal. Chopda (425108)</span>
            </a>
            <a
              href={`tel:+91${SHOP_INFO.phonePrimary}`}
              className="inline-flex items-center gap-1 font-mono font-medium text-white hover:text-civic-marigold"
            >
              <Phone className="h-3 w-3" />
              <span>{SHOP_INFO.phonePrimaryFormatted}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Glass Navigation */}
      <nav
        aria-label="Primary Navigation"
        className="border-b border-ink/10 bg-paper/85 backdrop-blur-md"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-2.5 sm:gap-3 sm:px-6 sm:py-3">
          {/* Custom Editorial Brand Lockup */}
          <a
            href="#top"
            className="group flex min-w-0 items-center gap-2 rounded-xl py-0.5 pr-1 focus:outline-none sm:gap-3 sm:pr-2"
          >
            {/* CSC & Citizen Service Emblem */}
            <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-civic-cobalt/20 bg-white shadow-hairline transition-all duration-300 group-hover:scale-105 group-hover:border-civic-cobalt/45 sm:h-11 sm:w-11">
              <BrandLogo className="h-8 w-8 sm:h-9 sm:w-9" />
            </div>

            <div className="min-w-0 leading-none">
              {lang === 'en' ? (
                <div className="flex items-baseline gap-1 whitespace-nowrap sm:gap-1.5">
                  <span className="font-display text-[15px] font-extrabold tracking-tight text-ink sm:text-[21px]">
                    Prachi
                  </span>
                  <span className="font-serif text-[18px] font-normal italic text-civic-cobalt transition-colors duration-300 group-hover:text-civic-saffron sm:text-[25px]">
                    Online
                  </span>
                  <span className="font-display text-[15px] font-bold tracking-tight text-ink sm:text-[20px]">
                    Services
                  </span>
                </div>
              ) : (
                <div className="flex items-baseline gap-1 whitespace-nowrap font-display text-[15px] font-bold tracking-tight sm:text-[20px]">
                  <span className="text-ink">प्राची</span>
                  <span className="text-civic-cobalt transition-colors duration-300 group-hover:text-civic-saffron">
                    ऑनलाईन
                  </span>
                  <span className="text-ink">सर्व्हिसेस</span>
                </div>
              )}

              <div className="mt-1 flex items-center gap-2">
                <span className="truncate text-[10px] font-medium text-ink-muted sm:text-[11px]">
                  {lang === 'en'
                    ? 'प्राची ऑनलाईन सर्व्हिसेस · Ghodgaon'
                    : 'Prachi Online Services · घोडगाव'}
                </span>
                <span className="hidden items-center rounded border border-civic-saffron/25 bg-orange-50/90 px-1.5 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wider text-civic-saffron sm:inline-flex">
                  CSC · SBI CSP
                </span>
              </div>
            </div>
          </a>

          {/* Desktop Links */}
          <div className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-lg px-3 py-1.5 text-sm font-medium text-ink-soft transition-colors hover:bg-ink/5 hover:text-ink"
              >
                {item.label[lang]}
              </a>
            ))}
          </div>

          {/* Right Controls: Language Toggle + WhatsApp */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
            {/* Animated EN / मराठी Switch */}
            <div
              role="group"
              aria-label="Language Switcher"
              className="relative inline-flex items-center rounded-full border border-ink/15 bg-paper-muted p-0.5"
            >
              {(['en', 'mr'] as const).map((code) => {
                const active = lang === code;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => onLangChange(code)}
                    className={`relative z-10 rounded-full px-2 py-1 text-[11px] font-semibold transition-colors sm:px-2.5 sm:text-xs ${
                      active ? 'text-white' : 'text-ink-soft hover:text-ink'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="lang-pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                        className="absolute inset-0 -z-10 rounded-full bg-ink"
                      />
                    )}
                    {code === 'en' ? 'EN' : 'मराठी'}
                  </button>
                );
              })}
            </div>

            <Magnet className="hidden sm:inline-block" strength={0.18}>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-civic-cobalt px-4 py-2 text-xs font-semibold text-white shadow-hairline transition-colors hover:bg-civic-sapphire sm:text-sm"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{lang === 'en' ? 'WhatsApp' : 'व्हॉट्सअ‍ॅप'}</span>
              </a>
            </Magnet>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle Menu"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-ink/15 bg-white text-ink sm:h-9 sm:w-9 lg:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.22 }}
              className="overflow-hidden border-t border-ink/10 bg-paper lg:hidden"
            >
              <div className="flex flex-col gap-1 px-4 py-3">
                {navItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-lg px-3 py-2 text-sm font-medium text-ink hover:bg-ink/5"
                  >
                    {item.label[lang]}
                  </a>
                ))}
                <div className="mt-2 flex gap-2 border-t border-ink/10 pt-3">
                  <a
                    href={`tel:+91${SHOP_INFO.phonePrimary}`}
                    className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-ink/15 bg-white py-2 text-xs font-semibold text-ink"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    <span>{SHOP_INFO.phonePrimary}</span>
                  </a>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-civic-cobalt py-2 text-xs font-semibold text-white"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
