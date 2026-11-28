const TICKER_ITEMS = [
  { en: 'PAN Card', mr: 'पॅन कार्ड' },
  { en: 'Aaple Sarkar Certificates', mr: 'आपले सरकार दाखले' },
  { en: 'SBI CSP Banking', mr: 'SBI ग्राहक सेवा केंद्र' },
  { en: 'MahaDBT Scholarship', mr: 'महाडीबीटी शिष्यवृत्ती' },
  { en: 'Digital 7/12 & 8A', mr: '७/१२ व ८-अ उतारा' },
  { en: 'Police Verification', mr: 'पोलीस व्हेरीफिकेशन' },
  { en: 'Shop Act & Udyam', mr: 'शॉप अ‍ॅक्ट व उद्योग आधार' },
  { en: 'Govt Job & Police Forms', mr: 'सरकारी नोकरी अर्ज' },
  { en: 'Train, Bus & Flight Tickets', mr: 'रेल्वे, बस व विमान तिकीट' },
  { en: 'Jeevan Pramaan', mr: 'जिवन प्रमाणपत्र' },
  { en: 'Passport & Driving Licence', mr: 'पासपोर्ट व ड्रायव्हिंग लायसन्स' },
  { en: 'Print, Xerox & Typing', mr: 'प्रिंट, झेरॉक्स व टायपिंग' },
];

export function ServiceMarquee() {
  const repeated = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <div
      aria-label="Service Highlights"
      className="overflow-hidden border-b border-ink/10 bg-paper-warm py-3.5"
    >
      <div className="flex w-max animate-marquee items-center gap-6">
        {repeated.map((item, idx) => (
          <div key={`${item.en}-${idx}`} className="flex shrink-0 items-center gap-3">
            <span className="font-display text-sm font-semibold text-ink">{item.en}</span>
            <span className="text-xs font-medium text-ink-muted">• {item.mr}</span>
            <span className="ml-2 h-1.5 w-1.5 rounded-full bg-civic-saffron/70" />
          </div>
        ))}
      </div>
    </div>
  );
}
