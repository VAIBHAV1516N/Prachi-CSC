import { Check, Clock, Copy, Mail, MapPin, MessageCircle, Navigation, Phone, User } from 'lucide-react';
import { useState } from 'react';
import { buildWhatsAppLink, SHOP_INFO, type Lang } from '../data/shopInfo';
import { Magnet } from './reactbits/Magnet';
import { ScrollReveal } from './reactbits/ScrollReveal';

interface LocationSectionProps {
  lang: Lang;
}

export function LocationSection({ lang }: LocationSectionProps) {
  const [copiedField, setCopiedField] = useState<'address' | 'plus' | null>(null);

  const handleCopy = async (text: string, field: 'address' | 'plus') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Clipboard API may be restricted in non-HTTPS contexts
    }
  };

  return (
    <section id="location" className="bg-paper-muted py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <ScrollReveal>
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-civic-saffron">
              04 / {lang === 'en' ? 'Visit & Contact' : 'पत्ता, संपर्क व नकाशा'}
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              {lang === 'en'
                ? 'Find Prachi Online Services in Ghodgaon'
                : 'प्राची ऑनलाईन सर्व्हिसेसचा पत्ता व संपर्क'}
            </h2>
          </div>
        </ScrollReveal>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* Contact & Address Architectural Card */}
          <div className="flex flex-col justify-between rounded-2xl border border-ink/15 bg-white p-6 shadow-card sm:p-8 lg:col-span-5">
            <div className="space-y-6">
              {/* Address */}
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                    <MapPin className="h-3.5 w-3.5 text-civic-saffron" />
                    <span>{lang === 'en' ? 'Shop Address' : 'दुकानाचा पत्ता'}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy(SHOP_INFO.address.en, 'address')}
                    className="inline-flex items-center gap-1 rounded-md border border-ink/12 bg-paper px-2 py-1 font-mono text-[11px] font-medium text-ink-soft hover:border-ink/30 hover:text-ink"
                  >
                    {copiedField === 'address' ? (
                      <>
                        <Check className="h-3 w-3 text-civic-emerald" />
                        <span>{lang === 'en' ? 'Copied' : 'कॉपी झाले'}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>{lang === 'en' ? 'Copy' : 'कॉपी'}</span>
                      </>
                    )}
                  </button>
                </div>
                <p className="mt-2 font-display text-base font-bold text-ink sm:text-lg">
                  {SHOP_INFO.address[lang]}
                </p>
                <div className="mt-2 flex items-center gap-2 font-mono text-xs text-ink-muted">
                  <span>Plus Code: {SHOP_INFO.plusCode}</span>
                  <button
                    type="button"
                    onClick={() => handleCopy(SHOP_INFO.plusCode, 'plus')}
                    aria-label="Copy Plus Code"
                    className="text-civic-cobalt hover:underline"
                  >
                    {copiedField === 'plus' ? '✓' : 'Copy'}
                  </button>
                </div>
              </div>

              {/* Proprietor & Numbers */}
              <div className="grid gap-4 border-t border-ink/10 pt-5 sm:grid-cols-2">
                <div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                    <User className="h-3.5 w-3.5 text-civic-cobalt" />
                    <span>{lang === 'en' ? 'Proprietor' : 'प्रोप्रा.'}</span>
                  </span>
                  <p className="mt-1 font-display text-base font-bold text-ink">
                    {SHOP_INFO.proprietor[lang]}
                  </p>
                </div>

                <div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                    <Mail className="h-3.5 w-3.5 text-civic-cobalt" />
                    <span>Email</span>
                  </span>
                  <a
                    href={`mailto:${SHOP_INFO.email}`}
                    className="mt-1 block break-all text-sm font-semibold text-civic-cobalt hover:underline"
                  >
                    {SHOP_INFO.email}
                  </a>
                </div>
              </div>

              <div className="grid gap-4 border-t border-ink/10 pt-5 sm:grid-cols-2">
                <div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                    <Phone className="h-3.5 w-3.5 text-civic-emerald" />
                    <span>{lang === 'en' ? 'Primary / WhatsApp' : 'मोबाईल / व्हॉट्सअ‍ॅप'}</span>
                  </span>
                  <a
                    href={`tel:+91${SHOP_INFO.phonePrimary}`}
                    className="mt-1 block font-mono text-base font-bold text-ink hover:text-civic-cobalt"
                  >
                    {SHOP_INFO.phonePrimaryFormatted}
                  </a>
                </div>

                <div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                    <Phone className="h-3.5 w-3.5 text-civic-cobalt" />
                    <span>{lang === 'en' ? 'SBI CSP Mobile' : 'SBI केंद्र मोबाईल'}</span>
                  </span>
                  <a
                    href={`tel:+91${SHOP_INFO.phoneCsp}`}
                    className="mt-1 block font-mono text-base font-bold text-ink hover:text-civic-cobalt"
                  >
                    {SHOP_INFO.phoneCspFormatted}
                  </a>
                </div>
              </div>

              {/* Honest Counter Availability Note */}
              <div className="rounded-xl border border-ink/10 bg-paper p-3.5">
                <div className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-civic-saffron" />
                  <p className="text-xs leading-relaxed text-ink-soft">
                    {SHOP_INFO.hoursNote[lang]}
                  </p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-6 flex flex-wrap gap-3 border-t border-ink/10 pt-6">
              <Magnet strength={0.16} className="flex-1">
                <a
                  href={SHOP_INFO.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-ink px-4 py-3 text-xs font-semibold text-white transition-colors hover:bg-civic-cobalt sm:text-sm"
                >
                  <Navigation className="h-4 w-4" />
                  <span>{lang === 'en' ? 'Open Google Maps' : 'गुगल मॅप दिशा'}</span>
                </a>
              </Magnet>

              <Magnet strength={0.16} className="flex-1">
                <a
                  href={buildWhatsAppLink(
                    lang === 'mr'
                      ? 'नमस्कार आकाश जी, मला दुकानावर येण्यापूर्वी संपर्क करायचा आहे.'
                      : 'Namaskar Akash ji, I want to confirm shop availability before visiting.'
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-full border border-ink/20 bg-paper px-4 py-3 text-xs font-semibold text-ink transition-colors hover:border-civic-emerald hover:text-civic-emerald sm:text-sm"
                >
                  <MessageCircle className="h-4 w-4 text-civic-emerald" />
                  <span>{lang === 'en' ? 'Chat on WhatsApp' : 'व्हॉट्सअ‍ॅप मेसेज'}</span>
                </a>
              </Magnet>
            </div>
          </div>

          {/* Embedded Google Maps Frame */}
          <div className="relative flex flex-col overflow-hidden rounded-2xl border border-ink/15 bg-white shadow-card lg:col-span-7">
            <div className="flex items-center justify-between border-b border-ink/10 bg-paper px-4 py-2.5">
              <div className="flex items-center gap-2 font-mono text-xs text-ink-soft">
                <span className="h-2 w-2 rounded-full bg-civic-emerald" />
                <span>21.2366° N, 75.1106° E · Ghodgaon, Chopda</span>
              </div>
              <a
                href={SHOP_INFO.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="font-mono text-[11px] font-semibold text-civic-cobalt hover:underline"
              >
                maps.app.goo.gl ↗
              </a>
            </div>
            <iframe
              title="Prachi Online Services Location Map — Ghodgaon, Chopda"
              src={SHOP_INFO.mapsEmbedSrc}
              className="min-h-[380px] w-full flex-1 border-0"
              loading="lazy"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
