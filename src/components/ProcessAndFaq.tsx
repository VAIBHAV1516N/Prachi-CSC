import { ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import type { Lang } from '../data/shopInfo';
import { ScrollReveal } from './reactbits/ScrollReveal';

interface ProcessAndFaqProps {
  lang: Lang;
}

const STEPS = [
  {
    num: '01',
    title: { en: 'Check Documents Online', mr: 'आधी कागदपत्रे तपासा' },
    desc: {
      en: 'Click any service above to see the checklist, or WhatsApp us on 8956647264 so you never miss a document.',
      mr: 'वरील यादीतून कोणती कागदपत्रे लागतात ते पहा किंवा 8956647264 वर WhatsApp करून खात्री करा.',
    },
  },
  {
    num: '02',
    title: { en: 'Visit Main Road, Ghodgaon', mr: 'मेन रोड, घोडगाव दुकानावर या' },
    desc: {
      en: 'Bring original documents for clear scanning, photo capture, OTP or Aadhaar biometric authentication.',
      mr: 'स्पष्ट स्कॅनिंग, फोटो व ओटीपी/अंगठ्याच्या पडताळणीसाठी मूळ कागदपत्रे सोबत आणा.',
    },
  },
  {
    num: '03',
    title: { en: 'Verify & Collect Receipt', mr: 'तपासणी करून पावती घ्या' },
    desc: {
      en: 'Review every detail on screen before submission and receive your official printed acknowledgment slip.',
      mr: 'अर्ज सबमिट करण्यापूर्वी स्क्रीनवर सर्व माहिती तपासा आणि अधिकृत पावतीची प्रिंट घ्या.',
    },
  },
];

const FAQS = [
  {
    q: {
      en: 'Do I need to carry original documents, or will phone photos work?',
      mr: 'मूळ कागदपत्रे सोबत आणणे गरजेचे आहे का, की मोबाईलमधील फोटो चालतात?',
    },
    a: {
      en: 'For government certificates (Aaple Sarkar, MahaDBT, PAN, Police Verification), clear scans of original documents are recommended so applications are not rejected. For simple Mobile Print or Colour Print, you can send PDFs/photos directly via WhatsApp to 8956647264.',
      mr: 'शासकीय दाखले, महाडीबीटी, पॅन कार्ड व पोलीस व्हेरीफिकेशनसाठी मूळ कागदपत्रांचे स्पष्ट स्कॅनिंग आवश्यक असते, जेणेकरून अर्ज नाकारला जाऊ नये. साध्या मोबाईल प्रिंट किंवा कलर प्रिंटसाठी तुम्ही 8956647264 वर WhatsApp वर फाईल पाठवू शकता.',
    },
  },
  {
    q: {
      en: 'Which bank customers can withdraw cash at your SBI Customer Service Point?',
      mr: 'तुमच्या SBI ग्राहक सेवा केंद्रावर कोणत्या बँकेचे पैसे काढता येतात?',
    },
    a: {
      en: 'Along with SBI accounts, any bank account linked with your Aadhaar card (AePS enabled) can withdraw cash, check balance, or get a mini statement using your Aadhaar number and fingerprint.',
      mr: 'SBI खात्यासोबतच ज्या कोणत्याही बँक खात्याला तुमचे आधार कार्ड लिंक (AePS) आहे, त्या खात्यातून तुम्ही आधार क्रमांक व अंगठा लावून पैसे काढू शकता व शिल्लक तपासू शकता.',
    },
  },
  {
    q: {
      en: 'Can I apply for govt job recruitments or college forms not listed individually?',
      mr: 'यादीत नसलेला एखादा नवीन नोकरी अर्ज किंवा कॉलेज फॉर्म देखील भरून मिळेल का?',
    },
    a: {
      en: 'Yes. We provide 100+ online services including newly released central/state govt vacancies, university admissions, and municipal/gram schemes. Message the notification link or advertisement on WhatsApp to confirm.',
      mr: 'होय. केंद्र व राज्य शासनाच्या नवीन जाहिराती, महाविद्यालयीन प्रवेश आणि इतर १००+ ऑनलाईन सेवा उपलब्ध आहेत. कृपया जाहिरातीची माहिती WhatsApp वर पाठवून खात्री करा.',
    },
  },
  {
    q: {
      en: 'Do you handle Marathi & English typing along with Xerox and Scanning?',
      mr: 'झेरॉक्स व स्कॅनिंगसोबत मराठी आणि इंग्रजी टायपिंगची सुविधा आहे का?',
    },
    a: {
      en: 'Yes, Marathi and English typing, Xerox, Colour Print, Mobile/WhatsApp Print, and PDF document scanning & resizing are available at our counter.',
      mr: 'होय, आमच्या काउंटरवर मराठी व इंग्रजी टायपिंग, झेरॉक्स, कलर प्रिंट, मोबाईल प्रिंट आणि डॉक्युमेंट स्कॅनिंगची सुविधा उपलब्ध आहे.',
    },
  },
];

export function ProcessAndFaq({ lang }: ProcessAndFaqProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="border-b border-ink/10 bg-paper py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* 3-Step Workflow Strip */}
        <ScrollReveal>
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-civic-saffron">
            03 / {lang === 'en' ? 'How Counter Service Works' : 'कामाची पद्धत'}
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            {lang === 'en' ? 'Three Simple Steps. Zero Hassle.' : 'सोपी तीन-टप्प्यांची प्रक्रिया'}
          </h2>
        </ScrollReveal>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {STEPS.map((step) => (
            <div
              key={step.num}
              className="rounded-2xl border border-ink/12 bg-white p-6 shadow-hairline"
            >
              <span className="inline-block rounded-md bg-paper-warm px-2.5 py-1 font-mono text-xs font-bold text-civic-cobalt">
                STEP {step.num}
              </span>
              <h3 className="mt-4 font-display text-lg font-bold text-ink">{step.title[lang]}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{step.desc[lang]}</p>
            </div>
          ))}
        </div>

        {/* FAQ Accordion */}
        <div className="mt-16 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-civic-cobalt">
              {lang === 'en' ? 'Common Questions' : 'नेहमी विचारले जाणारे प्रश्न'}
            </span>
            <h3 className="mt-2 font-display text-2xl font-bold text-ink sm:text-3xl">
              {lang === 'en'
                ? 'Quick Answers Before You Visit'
                : 'येण्यापूर्वी उपयुक्त माहिती'}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              {lang === 'en'
                ? 'Have a question about document validity, Aadhaar linking, or an urgent form deadline? Call or WhatsApp directly.'
                : 'कागदपत्रे, आधार लिंक किंवा अर्जाच्या अंतिम तारखेबाबत काही शंका असल्यास थेट कॉल किंवा व्हॉट्सअ‍ॅप करा.'}
            </p>
          </div>

          <div className="space-y-3 lg:col-span-8">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.q.en}
                  className="overflow-hidden rounded-2xl border border-ink/12 bg-white shadow-hairline"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="font-display text-sm font-bold text-ink sm:text-base">
                      {item.q[lang]}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-ink-muted transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-civic-cobalt' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-ink/10 px-5 py-4 text-sm leading-relaxed text-ink-soft">
                          {item.a[lang]}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
