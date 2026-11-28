import { ArrowUpRight, Briefcase, GraduationCap, Printer, Sprout } from 'lucide-react';
import type { ServiceCategoryId } from '../data/services';
import type { Lang } from '../data/shopInfo';
import { ScrollReveal } from './reactbits/ScrollReveal';
import { SpotlightCard } from './reactbits/SpotlightCard';

interface SpecialDesksBentoProps {
  lang: Lang;
  onJumpToCategory: (category: ServiceCategoryId) => void;
}

export function SpecialDesksBento({ lang, onJumpToCategory }: SpecialDesksBentoProps) {
  const desks = [
    {
      id: 'schemes' as ServiceCategoryId,
      span: 'lg:col-span-7',
      tag: { en: 'Guidance Desk 01', mr: 'विशेष विभाग ०१' },
      title: {
        en: 'Sarkari Yojana & Farmer Guidance Kendra',
        mr: 'सरकारी योजना व शेतकरी मार्गदर्शन केंद्र',
      },
      desc: {
        en: 'Complete online application & eligibility check for PM-Kisan, Crop Insurance (Pik Vima), Digital 7/12, Ayushman Bharat, Bandhkam Kamgar, and Maharashtra welfare schemes.',
        mr: 'पीएम किसान, पीक विमा, डिजिटल ७/१२, आयुष्मान भारत, बांधकाम कामगार आणि राज्य शासनाच्या सर्व कल्याणकारी योजनांचे ऑनलाईन अर्ज व मार्गदर्शन.',
      },
      chips: ['PM-Kisan', 'Pik Vima', 'Digital 7/12', 'Ayushman Card', 'e-Shram'],
      icon: Sprout,
      accent: 'text-civic-emerald bg-emerald-50 border-emerald-200',
    },
    {
      id: 'jobs' as ServiceCategoryId,
      span: 'lg:col-span-5',
      tag: { en: 'Guidance Desk 02', mr: 'विशेष विभाग ०२' },
      title: {
        en: 'Govt Jobs & Exam Help Center',
        mr: 'सरकारी नोकरी व परीक्षा मदत केंद्र',
      },
      desc: {
        en: 'Error-free online form filling for Police Bharti, Talathi, Circle, Shipai, SSC, Railway, 10th/12th Board, 25% RTE & Navodaya admissions.',
        mr: 'पोलीस भरती, तलाठी, सर्कल, शिपाई, SSC, रेल्वे तसेच १०वी/१२वी, २५% आर.टी.ई. व नवोदय प्रवेशाचे अचूक ऑनलाईन अर्ज.',
      },
      chips: ['Police Bharti', 'Talathi', '25% RTE', 'Navodaya', 'Employment Card'],
      icon: Briefcase,
      accent: 'text-civic-cobalt bg-civic-sky border-blue-200',
    },
    {
      id: 'schemes' as ServiceCategoryId,
      span: 'lg:col-span-5',
      tag: { en: 'Guidance Desk 03', mr: 'विशेष विभाग ०३' },
      title: {
        en: 'MahaDBT Student Scholarship Desk',
        mr: 'महा डीबीटी व विद्यार्थी शिष्यवृत्ती विभाग',
      },
      desc: {
        en: 'New scholarship registration, yearly renewal (Mudatwadh), Aadhaar-NPCI seeding check, and college admission document scanning.',
        mr: 'नवीन शिष्यवृत्ती नोंदणी, मुदतवाढ नूतनीकरण, आधार-बँक NPCI तपासणी व कॉलेज प्रवेशाची सर्व कामे.',
      },
      chips: ['Post-Matric', 'Mudatwadh', 'Hostel Allowance', 'College Admission'],
      icon: GraduationCap,
      accent: 'text-civic-saffron bg-orange-50 border-orange-200',
    },
    {
      id: 'utility' as ServiceCategoryId,
      span: 'lg:col-span-7',
      tag: { en: 'Counter Desk 04', mr: 'विशेष विभाग ०४' },
      title: {
        en: 'Print, Xerox, Typing & Ticket Booking',
        mr: 'कलर प्रिंट, झेरॉक्स, टायपिंग व तिकीट बुकिंग',
      },
      desc: {
        en: 'Send files on WhatsApp for instant Mobile Print, high-clarity Xerox, document scanning, Marathi & English typing, MSEDCL electricity bills, and Train/Bus/Flight e-tickets.',
        mr: 'व्हॉट्सअ‍ॅपवरून थेट मोबाईल प्रिंट, कलर प्रिंट, झेरॉक्स, स्कॅनिंग, मराठी/इंग्रजी टायपिंग, महावितरण वीज बिल आणि रेल्वे/बस/विमान तिकीट बुकिंग.',
      },
      chips: ['Mobile Print', 'Colour Print', 'Marathi Typing', 'Train/Flight Ticket', 'MSEDCL Bill'],
      icon: Printer,
      accent: 'text-ink bg-paper-warm border-ink/15',
    },
  ];

  return (
    <section id="desks" className="border-b border-ink/10 bg-paper-muted py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <ScrollReveal>
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-civic-saffron">
              02 / {lang === 'en' ? 'Dedicated Help Desks' : 'विशेष मदत कक्ष'}
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              {lang === 'en'
                ? 'Specialized Guidance for Students, Farmers & Citizens'
                : 'विद्यार्थी, शेतकरी व नागरिकांसाठी स्वतंत्र मदत कक्ष'}
            </h2>
          </div>
        </ScrollReveal>

        <div className="mt-10 grid gap-5 lg:grid-cols-12">
          {desks.map((desk) => {
            const Icon = desk.icon;
            return (
              <SpotlightCard
                key={desk.title.en}
                onClick={() => onJumpToCategory(desk.id)}
                spotlightColor="rgba(217, 90, 21, 0.08)"
                className={`${desk.span} group cursor-pointer rounded-2xl border border-ink/12 bg-white p-6 shadow-hairline transition-all hover:-translate-y-0.5 hover:border-ink/30 hover:shadow-card sm:p-7`}
              >
                <div className="flex h-full flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                        {desk.tag[lang]}
                      </span>
                      <span
                        className={`flex h-9 w-9 items-center justify-center rounded-xl border ${desk.accent}`}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-xl font-bold text-ink group-hover:text-civic-cobalt sm:text-2xl">
                      {desk.title[lang]}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">{desk.desc[lang]}</p>
                  </div>

                  <div className="mt-6 flex flex-col gap-3 border-t border-ink/10 pt-4 sm:flex-row sm:items-end sm:justify-between">
                    <div className="flex flex-wrap gap-1.5">
                      {desk.chips.map((chip) => (
                        <span
                          key={chip}
                          className="rounded-md border border-ink/10 bg-paper px-2.5 py-1 text-[11px] font-medium text-ink-soft"
                        >
                          {chip}
                        </span>
                      ))}
                    </div>

                    <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-civic-cobalt">
                      <span>{lang === 'en' ? 'Filter Services' : 'सेवा पहा'}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
