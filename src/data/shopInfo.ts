export type Lang = 'en' | 'mr';

export const SHOP_INFO = {
  name: {
    en: 'Prachi Online Services',
    mr: 'प्राची ऑनलाईन सर्व्हिसेस',
  },
  shortName: {
    en: 'Prachi CSC & SBI CSP',
    mr: 'प्राची सी.एस.सी. व एस.बी.आय. केंद्र',
  },
  proprietor: {
    en: 'Akash Barela',
    mr: 'आकाश बारेला',
  },
  address: {
    en: 'Main Road, Ghodgaon, Tal. Chopda, Dist. Jalgaon, Maharashtra — 425108',
    mr: 'मेन रोड, घोडगाव, ता. चोपडा, जि. जळगाव, महाराष्ट्र — ४२५१०८',
  },
  plusCode: '64P6+J6 Ghodgaon, Maharashtra',
  coordinates: {
    lat: 21.2365633,
    lng: 75.1105963,
  },
  phonePrimary: '8956647264',
  phonePrimaryFormatted: '+91 89566 47264',
  phoneCsp: '7517603051',
  phoneCspFormatted: '+91 75176 03051',
  whatsappNumber: '918956647264',
  email: 'barelaakash254@gmail.com',
  mapsUrl: 'https://maps.app.goo.gl/mQpyKrJwftx3aTD99',
  mapsEmbedSrc:
    'https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3718.8810920251785!2d75.1080214!3d21.2365633!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bd8d783577c0427%3A0x9aea5d3ad8ea8a9!2sPrachi%20Online%20Services!5e0!3m2!1sen!2sin!4v1795776027830!5m2!1sen!2sin',
  sbiCsp: {
    cspCode: '16376884',
    cspName: 'AKASH BARELA',
    cspMobile: '7517603051',
    linkBranch: 'LASUR',
    linkBranchCode: '08718',
    cspLocation: 'GHODGAON',
  },
  affiliations: [
    { en: 'CSC Digital India', mr: 'CSC डिजिटल इंडिया' },
    { en: 'Aaple Sarkar Seva', mr: 'आपले सरकार सेवा' },
    { en: 'SBI Customer Service Point', mr: 'SBI ग्राहक सेवा केंद्र' },
    { en: 'MahaDBT Desk', mr: 'महाडीबीटी केंद्र' },
  ],
  /**
   * Note: Google Maps does not list fixed shop hours yet.
   * Update this text once daily timings are confirmed.
   */
  hoursNote: {
    en: 'Call or WhatsApp before visiting to confirm today’s counter availability.',
    mr: 'काउंटरची आजची वेळ जाणून घेण्यासाठी येण्यापूर्वी कॉल किंवा व्हॉट्सअ‍ॅप करा.',
  },
} as const;

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${SHOP_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
