import { SHOP_INFO, type Lang } from '../data/shopInfo';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  lang: Lang;
}

export function Footer({ lang }: FooterProps) {
  return (
    <footer className="border-t border-ink/10 bg-ink-night py-12 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-8 border-b border-white/10 pb-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white shadow-hairline">
                <BrandLogo className="h-8 w-8" />
              </div>
              <div>
                <h2 className="font-display text-xl font-bold text-white">
                  {SHOP_INFO.name[lang]}
                </h2>
                <p className="font-mono text-xs text-slate-400">
                  {lang === 'en' ? 'प्राची ऑनलाईन सर्व्हिसेस' : 'Prachi Online Services'} ·{' '}
                  {SHOP_INFO.proprietor[lang]}
                </p>
              </div>
            </div>
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-slate-400">
              {SHOP_INFO.address[lang]}
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-white">
              {lang === 'en' ? 'Quick Links' : 'महत्वाचे विभाग'}
            </h3>
            <ul className="mt-3 space-y-2 text-xs">
              <li>
                <a href="#services" className="hover:text-white">
                  {lang === 'en' ? 'All Services & Checklists' : 'सर्व सेवा व कागदपत्रे'}
                </a>
              </li>
              <li>
                <a href="#sbi-csp" className="hover:text-white">
                  {lang === 'en' ? 'SBI Customer Service Point' : 'SBI ग्राहक सेवा केंद्र'}
                </a>
              </li>
              <li>
                <a href="#desks" className="hover:text-white">
                  {lang === 'en' ? 'Special Guidance Desks' : 'विशेष मदत कक्ष'}
                </a>
              </li>
              <li>
                <a href="#location" className="hover:text-white">
                  {lang === 'en' ? 'Google Maps & Contact' : 'पत्ता व गुगल मॅप'}
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-white">
              {lang === 'en' ? 'Counter Contacts' : 'संपर्क माहिती'}
            </h3>
            <ul className="mt-3 space-y-2 font-mono text-xs">
              <li>
                Primary / WhatsApp:{' '}
                <a href={`tel:+91${SHOP_INFO.phonePrimary}`} className="text-white hover:underline">
                  {SHOP_INFO.phonePrimaryFormatted}
                </a>
              </li>
              <li>
                SBI CSP Mobile:{' '}
                <a href={`tel:+91${SHOP_INFO.phoneCsp}`} className="text-white hover:underline">
                  {SHOP_INFO.phoneCspFormatted}
                </a>
              </li>
              <li>
                Email:{' '}
                <a href={`mailto:${SHOP_INFO.email}`} className="text-white hover:underline">
                  {SHOP_INFO.email}
                </a>
              </li>
              <li>SBI CSP Code: {SHOP_INFO.sbiCsp.cspCode} (Link: Lasur 08718)</li>
            </ul>
          </div>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-3 text-[11px] text-slate-400 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {SHOP_INFO.name.en} — Ghodgaon, Tal. Chopda.
          </p>
          <p>
            {lang === 'en'
              ? 'Independent CSC, Aaple Sarkar & SBI CSP facilitation center. Document checklists are indicative; official portal norms apply.'
              : 'CSC, आपले सरकार व SBI ग्राहक सेवा केंद्र. कागदपत्रांची यादी मार्गदर्शक असून अधिकृत पोर्टलचे नियम लागू राहतील.'}
          </p>
        </div>
      </div>
    </footer>
  );
}
