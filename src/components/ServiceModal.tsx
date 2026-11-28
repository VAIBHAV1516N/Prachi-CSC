import { Check, FileText, MessageCircle, Phone, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import type { ServiceItem } from '../data/services';
import { buildWhatsAppLink, SHOP_INFO, type Lang } from '../data/shopInfo';

interface ServiceModalProps {
  service: ServiceItem | null;
  lang: Lang;
  onClose: () => void;
}

export function ServiceModal({ service, lang, onClose }: ServiceModalProps) {
  const [checkedDocs, setCheckedDocs] = useState<Record<number, boolean>>({});

  useEffect(() => {
    setCheckedDocs({});
  }, [service?.id]);

  useEffect(() => {
    if (!service) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [service, onClose]);

  const docs = service ? service.documents[lang] : [];
  const checkedCount = docs.filter((_, idx) => checkedDocs[idx]).length;

  return (
    <AnimatePresence>
      {service && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6 md:p-8"
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-ink/55 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ type: 'spring', stiffness: 280, damping: 26 }}
            className="relative z-10 flex max-h-[calc(100dvh-2rem)] w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-ink/15 bg-paper shadow-elevated sm:max-h-[calc(100dvh-4rem)]"
          >
            {/* Header */}
            <div className="flex shrink-0 items-start justify-between gap-4 border-b border-ink/10 bg-white px-5 py-4 sm:px-6">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded bg-ink px-2 py-0.5 font-mono text-[11px] font-semibold text-white">
                    #{service.code}
                  </span>
                  <span className="rounded-full bg-civic-sky px-2.5 py-0.5 font-mono text-[11px] font-semibold text-civic-cobalt">
                    {service.portal}
                  </span>
                </div>
                <h3
                  id="service-modal-title"
                  className="mt-1.5 font-display text-lg font-bold leading-snug text-ink sm:text-xl"
                >
                  {service.title[lang]}
                </h3>
                <p className="mt-0.5 text-xs font-medium text-ink-muted">
                  {service.title[lang === 'en' ? 'mr' : 'en']}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="shrink-0 rounded-lg border border-ink/15 p-2 text-ink-soft transition-colors hover:bg-ink/5 hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="min-h-0 flex-1 overflow-y-auto px-5 py-4 sm:px-6">
              <p className="text-sm leading-relaxed text-ink-soft">{service.summary[lang]}</p>

              {/* Interactive Checklist */}
              <div className="mt-4 rounded-xl border border-ink/12 bg-white p-4">
                <div className="flex items-center justify-between gap-2 border-b border-ink/10 pb-2.5">
                  <div className="flex items-center gap-2">
                    <FileText className="h-4 w-4 shrink-0 text-civic-saffron" />
                    <span className="font-display text-sm font-bold text-ink">
                      {lang === 'en'
                        ? 'Documents Checklist (Tap to verify ready docs)'
                        : 'लागणारी कागदपत्रे (तयार असल्यास टिक करा)'}
                    </span>
                  </div>
                  <span className="shrink-0 font-mono text-xs font-semibold text-civic-cobalt">
                    {checkedCount}/{docs.length}
                  </span>
                </div>

                <div className="mt-2.5 space-y-1.5">
                  {docs.map((doc, idx) => {
                    const isChecked = !!checkedDocs[idx];
                    return (
                      <button
                        key={doc}
                        type="button"
                        onClick={() =>
                          setCheckedDocs((prev) => ({ ...prev, [idx]: !prev[idx] }))
                        }
                        className={`flex w-full items-start gap-3 rounded-lg border px-3 py-2 text-left text-xs transition-colors sm:text-sm ${
                          isChecked
                            ? 'border-civic-emerald/40 bg-emerald-50/70 text-ink'
                            : 'border-ink/10 bg-paper hover:border-ink/25'
                        }`}
                      >
                        <span
                          className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors ${
                            isChecked
                              ? 'border-civic-emerald bg-civic-emerald text-white'
                              : 'border-ink/30 bg-white'
                          }`}
                        >
                          {isChecked && <Check className="h-3 w-3" />}
                        </span>
                        <span className={isChecked ? 'line-through opacity-75' : ''}>{doc}</span>
                      </button>
                    );
                  })}
                </div>

                <p className="mt-3 text-[11px] leading-relaxed text-ink-muted">
                  {lang === 'en'
                    ? 'Note: Bring original documents for clear scanning/biometric check. Exact requirement may vary slightly by category or scheme—confirm on WhatsApp before visiting.'
                    : 'टीप: स्कॅनिंग व बायोमेट्रिक पडताळणीसाठी मूळ कागदपत्रे सोबत आणा. प्रवर्ग किंवा योजनेनुसार अतिरिक्त कागदपत्रे लागू शकतात—येण्यापूर्वी खात्री करा.'}
                </p>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-ink/10 bg-white px-5 py-3.5 sm:px-6">
              <a
                href={`tel:+91${SHOP_INFO.phonePrimary}`}
                className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-paper px-4 py-2 text-xs font-semibold text-ink hover:border-ink/35 sm:text-sm"
              >
                <Phone className="h-4 w-4 text-civic-cobalt" />
                <span>{SHOP_INFO.phonePrimaryFormatted}</span>
              </a>

              <a
                href={buildWhatsAppLink(
                  lang === 'mr'
                    ? `नमस्कार आकाश जी, मला "${service.title.mr}" (${service.title.en}) सेवेची माहिती व कागदपत्रे कन्फर्म करायची आहेत.`
                    : `Namaskar Akash ji, I want to enquire about "${service.title.en}" at Prachi Online Services.`
                )}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-civic-cobalt px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-civic-sapphire sm:text-sm"
              >
                <MessageCircle className="h-4 w-4" />
                <span>
                  {lang === 'en' ? 'Ask on WhatsApp' : 'व्हॉट्सअ‍ॅपवर विचारा'}
                </span>
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
