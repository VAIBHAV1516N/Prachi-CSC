import {
  ArrowLeftRight,
  Banknote,
  Building2,
  Fingerprint,
  Landmark,
  Shield,
  WalletCards,
} from 'lucide-react';
import { buildWhatsAppLink, SHOP_INFO, type Lang } from '../data/shopInfo';
import { DecryptedText } from './reactbits/DecryptedText';
import { DotGrid } from './reactbits/DotGrid';
import { Magnet } from './reactbits/Magnet';
import { ScrollReveal } from './reactbits/ScrollReveal';
import { SpotlightCard } from './reactbits/SpotlightCard';

interface SbiCspSectionProps {
  lang: Lang;
}

const SBI_FEATURES = [
  {
    icon: Fingerprint,
    title: { en: 'Aadhaar Cash Withdrawal (AePS)', mr: 'आधारद्वारे रोख रक्कम काढणे (AePS)' },
    desc: {
      en: 'Withdraw cash instantly from SBI or any Aadhaar-linked bank account using biometric thumb verification.',
      mr: 'SBI किंवा कोणत्याही आधार-लिंक बँक खात्यातून अंगठा लावून सुरक्षित रोख रक्कम काढा.',
    },
  },
  {
    icon: Banknote,
    title: { en: 'Cash Deposit & Balance Check', mr: 'रक्कम भरणे व शिल्लक तपासणी' },
    desc: {
      en: 'Deposit cash into your SBI account, check live balance, and take a printed mini statement slip.',
      mr: 'SBI खात्यात पैसे भरणे, शिल्लक तपासणे आणि मिनी स्टेटमेंट पावती मिळवा.',
    },
  },
  {
    icon: ArrowLeftRight,
    title: { en: 'Domestic Money Transfer', mr: 'तत्काळ मनी ट्रान्सफर' },
    desc: {
      en: 'Send funds quickly to any bank account across India with verified transaction receipt.',
      mr: 'भारतातील कोणत्याही बँक खात्यावर सुरक्षित व तत्काळ पैसे पाठवा.',
    },
  },
  {
    icon: Landmark,
    title: { en: 'Account Opening Assistance', mr: 'नवीन बँक खाते उघडणे' },
    desc: {
      en: 'Open SBI CSP / Jan-Dhan savings accounts locally without standing in long city branch queues.',
      mr: 'मोठ्या शाखेच्या रांगेत न उभे राहता स्थानिक केंद्रावरच SBI बचत खाते उघडण्यासाठी मदत.',
    },
  },
  {
    icon: Shield,
    title: { en: 'PMJJBY, PMSBY & Atal Pension', mr: 'सुरक्षा विमा व अटल पेन्शन योजना' },
    desc: {
      en: 'Enroll in govt social security life & accident insurance covers and Atal Pension Yojana.',
      mr: 'पंतप्रधान जीवन ज्योती, सुरक्षा विमा आणि अटल पेन्शन योजनेत नोंदणी.',
    },
  },
  {
    icon: WalletCards,
    title: { en: 'Loan EMI & FASTag Desk', mr: 'लोन ई.एम.आय. व फास्टॅग सेवा' },
    desc: {
      en: 'Pay monthly vehicle/personal loan EMIs and get FASTag issuance or instant recharge.',
      mr: 'गाडी/कर्ज लोनचे मासिक हप्ते भरणे तसेच नवीन फास्टॅग व रिचार्ज सुविधा.',
    },
  },
];

export function SbiCspSection({ lang }: SbiCspSectionProps) {
  return (
    <section
      id="sbi-csp"
      className="relative overflow-hidden border-b border-white/10 bg-ink-night py-16 text-white bg-arch-grid-dark lg:py-24"
    >
      <DotGrid
        className="absolute inset-0 h-full w-full opacity-70"
        baseColor="rgba(255, 255, 255, 0.12)"
        activeColor="rgba(56, 189, 248, 0.85)"
        gap={32}
        dotSize={1.4}
        proximity={135}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
        <ScrollReveal>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-500/10 px-3.5 py-1 font-mono text-xs font-semibold text-sky-300">
                <Building2 className="h-3.5 w-3.5" />
                <span>
                  {lang === 'en'
                    ? 'STATE BANK OF INDIA · CUSTOMER SERVICE POINT'
                    : 'भारतीय स्टेट बँक · ग्राहक सेवा केंद्र (CSP)'}
                </span>
              </div>

              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.65rem]">
                {lang === 'en'
                  ? 'Village-Level SBI Banking Right in Ghodgaon'
                  : 'घोडगावमध्येच अधिकृत SBI बँकिंग व ग्राहक सेवा केंद्र'}
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
                {lang === 'en'
                  ? 'Save travel time to Lasur or Chopda branches. Withdraw cash via Aadhaar biometrics, deposit money, check balance, or enroll in government insurance schemes right at our counter.'
                  : 'लासुर किंवा चोपडा शाखेत जाण्याचा वेळ वाचवा. आमच्या अधिकृत SBI ग्राहक सेवा केंद्रावर आधार अंगठाद्वारे रोख रक्कम, खाते भरणा व सरकारी विमा योजनांचा लाभ घ्या.'}
              </p>
            </div>

            {/* Official CSP Credential Plate */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-white/15 bg-ink-panel/90 p-5 backdrop-blur-md">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-sky-300">
                    {lang === 'en' ? 'Official CSP Record' : 'अधिकृत केंद्र तपशील'}
                  </span>
                  <span className="rounded bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-300">
                    ACTIVE DESK
                  </span>
                </div>

                <dl className="mt-3.5 grid grid-cols-2 gap-x-4 gap-y-3 font-mono text-xs">
                  <div>
                    <dt className="text-[10px] text-slate-400">CSP CODE</dt>
                    <dd className="mt-0.5 font-semibold text-white">
                      <DecryptedText text={SHOP_INFO.sbiCsp.cspCode} />
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[10px] text-slate-400">LINK BRANCH</dt>
                    <dd className="mt-0.5 font-semibold text-white">
                      {SHOP_INFO.sbiCsp.linkBranch} ({SHOP_INFO.sbiCsp.linkBranchCode})
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[10px] text-slate-400">CSP OPERATOR</dt>
                    <dd className="mt-0.5 font-semibold text-white">
                      {SHOP_INFO.sbiCsp.cspName}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[10px] text-slate-400">CSP HELPLINE</dt>
                    <dd className="mt-0.5 font-semibold text-sky-300">
                      <a href={`tel:+91${SHOP_INFO.phoneCsp}`} className="hover:underline">
                        {SHOP_INFO.phoneCspFormatted}
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* 6 Banking Cards */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SBI_FEATURES.map((feat) => {
            const Icon = feat.icon;
            return (
              <SpotlightCard
                key={feat.title.en}
                spotlightColor="rgba(56, 189, 248, 0.14)"
                className="rounded-2xl border border-white/12 bg-white/[0.04] p-5 backdrop-blur-sm transition-colors hover:border-sky-400/40"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-500/15 text-sky-300">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-white">
                  {feat.title[lang]}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{feat.desc[lang]}</p>
              </SpotlightCard>
            );
          })}
        </div>

        {/* Bottom CSP Callout */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/12 bg-white/[0.03] px-6 py-4">
          <p className="text-xs text-slate-300 sm:text-sm">
            {lang === 'en'
              ? 'Carry your Aadhaar Card or Passbook for fast AePS & SBI CSP counter support.'
              : 'त्वरित बँकिंग सेवेसाठी आधार कार्ड किंवा बँक पासबुक सोबत आणा.'}
          </p>
          <Magnet strength={0.16}>
            <a
              href={buildWhatsAppLink(
                lang === 'mr'
                  ? 'नमस्कार, मला SBI ग्राहक सेवा केंद्रावर (CSP) बँकिंग कामाबद्दल विचारायचे आहे.'
                  : 'Namaskar, I have an enquiry regarding SBI CSP banking service at Ghodgaon.'
              )}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-bold text-ink transition-colors hover:bg-sky-200 sm:text-sm"
            >
              <span>
                {lang === 'en' ? 'Check Banking Availability' : 'बँकिंग वेळेबद्दल विचारा'}
              </span>
            </a>
          </Magnet>
        </div>
      </div>
    </section>
  );
}
