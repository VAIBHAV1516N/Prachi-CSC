import type { Lang } from './shopInfo';

export type ServiceCategoryId =
  | 'all'
  | 'govt'
  | 'jobs'
  | 'schemes'
  | 'banking'
  | 'business'
  | 'utility';

export interface ServiceItem {
  id: string;
  code: string;
  category: Exclude<ServiceCategoryId, 'all'>;
  portal: string;
  title: Record<Lang, string>;
  summary: Record<Lang, string>;
  documents: Record<Lang, string[]>;
  featured?: boolean;
  tags: string[];
}

export interface ServiceCategory {
  id: ServiceCategoryId;
  label: Record<Lang, string>;
  shortLabel: Record<Lang, string>;
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'all',
    label: { en: 'All Services', mr: 'सर्व सेवा' },
    shortLabel: { en: 'All', mr: 'सर्व' },
  },
  {
    id: 'govt',
    label: { en: 'Govt Certificates & ID', mr: 'शासकीय दाखले व कार्ड' },
    shortLabel: { en: 'Certificates', mr: 'दाखले' },
  },
  {
    id: 'jobs',
    label: { en: 'Jobs & Admissions', mr: 'नोकरी व प्रवेश अर्ज' },
    shortLabel: { en: 'Jobs & Exams', mr: 'नोकरी व परीक्षा' },
  },
  {
    id: 'schemes',
    label: { en: 'MahaDBT & Schemes', mr: 'महाडीबीटी व योजना' },
    shortLabel: { en: 'Schemes', mr: 'योजना' },
  },
  {
    id: 'banking',
    label: { en: 'SBI CSP & Insurance', mr: 'SBI बँकिंग व विमा' },
    shortLabel: { en: 'Banking', mr: 'बँकिंग' },
  },
  {
    id: 'business',
    label: { en: 'Business & Licenses', mr: 'व्यवसाय व परवाने' },
    shortLabel: { en: 'Business', mr: 'व्यवसाय' },
  },
  {
    id: 'utility',
    label: { en: 'Tickets, Bills & Print', mr: 'तिकीट, बिले व प्रिंट' },
    shortLabel: { en: 'Bills & Print', mr: 'बिले व प्रिंट' },
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'pan-card',
    code: '01',
    category: 'govt',
    portal: 'NSDL / UTIITSL',
    featured: true,
    title: {
      en: 'PAN Card (New, Correction & Reprint)',
      mr: 'पॅन कार्ड (नवीन, दुरुस्ती व प्रिंट)',
    },
    summary: {
      en: 'New PAN application, name/DOB/photo correction, Aadhaar-PAN linking check, and e-PAN print.',
      mr: 'नवीन पॅन कार्ड अर्ज, नाव/जन्मतारीख/फोटो दुरुस्ती, आधार लिंक तपासणी व ई-पॅन प्रिंट.',
    },
    documents: {
      en: ['Aadhaar Card (with linked mobile or biometric)', '2 Passport-size Photographs', 'Old PAN Copy (for correction/reprint)', 'Active Mobile Number & Email ID'],
      mr: ['आधार कार्ड (मोबाईल लिंक किंवा बायोमेट्रिक)', '२ पासपोर्ट साईज फोटो', 'जुने पॅन कार्ड प्रत (दुरुस्तीसाठी)', 'सुरू असलेला मोबाईल नंबर व ईमेल'],
    },
    tags: ['pan', 'nsdl', 'uti', 'पॅन कार्ड', 'identity'],
  },
  {
    id: 'aaple-sarkar-certificates',
    code: '02',
    category: 'govt',
    portal: 'Aaple Sarkar Maharashtra',
    featured: true,
    title: {
      en: 'Income, Caste, Domicile & Nationality',
      mr: 'उत्पन्न, जात, अधिवास व राष्ट्रीयत्व दाखला',
    },
    summary: {
      en: 'End-to-end online filing on Aaple Sarkar portal for Tehsil & SDO certificates with scan & upload.',
      mr: 'आपले सरकार पोर्टलवर तहसील व उपविभागीय कार्यालयाचे सर्व शासकीय दाखले स्कॅनिंगसह भरून मिळतील.',
    },
    documents: {
      en: ['Aadhaar Card & Ration Card', 'School Leaving Certificate (LC) / Bonafide', 'Talathi Income Report / Salary Slip (for Income)', 'Self-Declaration Form & Passport Photo', 'Ancestor Caste Proof / 1950 Proof (for Caste)'],
      mr: ['आधार कार्ड व रेशन कार्ड', 'शाळा सोडल्याचा दाखला (LC) / बोनाफाईड', 'तलाठी उत्पन्न अहवाल (उत्पन्न दाखल्यासाठी)', 'स्वयंघोषणापत्र व पासपोर्ट फोटो', 'जातीचा पुरावा / वंशावळ (जात दाखल्यासाठी)'],
    },
    tags: ['income', 'caste', 'domicile', 'utpanna', 'jat', 'aaple sarkar', 'दाखला'],
  },
  {
    id: 'non-creamy-ews',
    code: '03',
    category: 'govt',
    portal: 'Aaple Sarkar / MahaOnline',
    title: {
      en: 'Non-Creamy Layer & EWS Certificate',
      mr: 'नॉन-क्रिमिलेयर व ई.डब्ल्यू.एस. प्रमाणपत्र',
    },
    summary: {
      en: 'OBC/SBC/VJNT Non-Creamy Layer and Economically Weaker Section (EWS) application filing.',
      mr: 'ओबीसी/विमुक्त भटक्या जातींसाठी नॉन-क्रिमिलेयर व खुल्या प्रवर्गासाठी ई.डब्ल्यू.एस. अर्ज.',
    },
    documents: {
      en: ['Caste Certificate & Aadhaar Card', '3 Years Income Proof / Tehsil Income Certificate', 'Ration Card & School LC', 'Self-Declaration & Photograph'],
      mr: ['जात प्रमाणपत्र व आधार कार्ड', '३ वर्षांचा उत्पन्न दाखला', 'रेशन कार्ड व शाळेचा दाखला', 'स्वयंघोषणापत्र व फोटो'],
    },
    tags: ['ncl', 'non creamy layer', 'ews', 'नॉन क्रिमिलेयर'],
  },
  {
    id: 'aadhaar-services',
    code: '04',
    category: 'govt',
    portal: 'UIDAI / CSC',
    title: {
      en: 'Aadhaar Print, PVC Order & Status Check',
      mr: 'आधार कार्ड प्रिंट, पी.व्ही.सी. ऑर्डर व स्टेटस',
    },
    summary: {
      en: 'e-Aadhaar download, PVC Aadhaar card online order, address update guidance & Aadhaar bank seeding status.',
      mr: 'ई-आधार डाउनलोड, पी.व्ही.सी. आधार कार्ड ऑर्डर, पत्ता दुरुस्ती मदत व बँक लिंक तपासणी.',
    },
    documents: {
      en: ['Aadhaar Number / Enrolment Slip', 'Aadhaar-linked Mobile for OTP', 'Valid Address Proof (for online address update)'],
      mr: ['आधार क्रमांक / पावती', 'ओटीपीसाठी आधार लिंक मोबाईल', 'पत्ता बदलासाठी अधिकृत पुरावा'],
    },
    tags: ['aadhaar', 'aadhar', 'pvc', 'आधार कार्ड'],
  },
  {
    id: 'satbara-land-records',
    code: '05',
    category: 'govt',
    portal: 'Mahabhulekh / Digital 7/12',
    title: {
      en: 'Digital 7/12 (Satbara), 8A & Ferfar Extract',
      mr: 'डिजिटल ७/१२ (सातबारा), ८-अ व फेरफार उतारा',
    },
    summary: {
      en: 'Digitally signed 7/12, 8A, and Ferfar copies for Crop Insurance, PM-Kisan, bank loans, and certificates.',
      mr: 'पीक विमा, बँक कर्ज व दाखल्यांसाठी डिजिटल स्वाक्षरीयुक्त ७/१२, ८-अ व फेरफार उतारे.',
    },
    documents: {
      en: ['District, Taluka & Village Name', 'Survey / Gat Number or Khata Number'],
      mr: ['जिल्हा, तालुका व गावाचे नाव', 'गट नंबर किंवा खाते नंबर'],
    },
    tags: ['7/12', 'satbara', '8a', 'ferfar', 'mahabhulekh', 'सातबारा'],
  },
  {
    id: 'voter-id',
    code: '06',
    category: 'govt',
    portal: 'NVSP / Voters’ Service Portal',
    title: {
      en: 'Voter ID Registration & Correction',
      mr: 'मतदान कार्ड नवीन नोंदणी व दुरुस्ती',
    },
    summary: {
      en: 'Form 6 new voter registration, Form 8 address/name/photo correction, constituency transfer & e-EPIC download.',
      mr: 'नवीन मतदार नोंदणी (फॉर्म ६), नाव/पत्ता/फोटो दुरुस्ती (फॉर्म ८) व ई-मतदान कार्ड डाउनलोड.',
    },
    documents: {
      en: ['Aadhaar Card & Passport Photo', 'Age Proof (Birth Certificate / School LC / 10th Marksheet)', 'Address Proof / Ration Card / Electricity Bill'],
      mr: ['आधार कार्ड व पासपोर्ट फोटो', 'वयाचा पुरावा (जन्म दाखला / LC / १०वी गुणपत्रक)', 'पत्त्याचा पुरावा (रेशन कार्ड / वीज बिल)'],
    },
    tags: ['voter', 'epic', 'मतदान कार्ड', 'election'],
  },
  {
    id: 'police-verification',
    code: '07',
    category: 'govt',
    portal: 'Maharashtra Police PCS',
    featured: true,
    title: {
      en: 'Police Verification & Character Certificate',
      mr: 'पोलीस व्हेरीफिकेशन व चारित्र्य पडताळणी दाखला',
    },
    summary: {
      en: 'Online Police Clearance Certificate (PCC) / Character Verification filing for jobs, contracts & licences.',
      mr: 'नोकरी, कंत्राट व परवान्यांसाठी ऑनलाईन पोलीस व्हेरीफिकेशन व चारित्र्य पडताळणी अर्ज.',
    },
    documents: {
      en: ['Aadhaar Card & PAN Card', 'Passport Photo & Signature Scan', 'Company / Department Forwarding Letter (if applicable)', 'Local Residence Proof (10+ years / Sarpanch/Police Patil report if needed)'],
      mr: ['आधार कार्ड व पॅन कार्ड', 'फोटो व सही', 'कंपनी / विभागाचे शिफारस पत्र (लागू असल्यास)', 'स्थानिक रहिवासी पुरावा'],
    },
    tags: ['police verification', 'character', 'pcc', 'पोलीस व्हेरीफिकेशन', 'चारित्र्य'],
  },
  {
    id: 'jeevan-pramaan',
    code: '08',
    category: 'govt',
    portal: 'Jeevan Pramaan / CSC',
    title: {
      en: 'Jeevan Pramaan (Life Certificate)',
      mr: 'जिवन प्रमाणपत्र (पेन्शनधारक)',
    },
    summary: {
      en: 'Biometric Digital Life Certificate for senior citizen pensioners with instant acknowledgment receipt.',
      mr: 'पेन्शनधारक ज्येष्ठ नागरिकांसाठी बायोमेट्रिक डिजिटल जिवन प्रमाणपत्र व पावती.',
    },
    documents: {
      en: ['Aadhaar Card', 'PPO Number & Bank Account Number', 'Pension Sanctioning Authority Details', 'Active Mobile Number'],
      mr: ['आधार कार्ड', 'PPO नंबर व बँक खाते क्रमांक', 'पेन्शन मंजुरी विभागाची माहिती', 'मोबाईल नंबर'],
    },
    tags: ['jeevan pramaan', 'life certificate', 'pension', 'जिवन प्रमाणपत्र'],
  },
  {
    id: 'passport-visa',
    code: '09',
    category: 'govt',
    portal: 'Passport Seva',
    title: {
      en: 'Passport & Visa Application Assistance',
      mr: 'पासपोर्ट व व्हिसा ऑनलाईन अर्ज मदत',
    },
    summary: {
      en: 'Fresh or Tatkal Passport form filling, fee payment, PSK appointment booking, and visa form assistance.',
      mr: 'नवीन व तात्काळ पासपोर्ट अर्ज, फी भरणा, अपॉइंटमेंट बुकिंग व व्हिसा फॉर्म मदत.',
    },
    documents: {
      en: ['Aadhaar Card & PAN Card', '10th Passing Certificate (for ECNR)', 'Birth Certificate / School LC', 'Active Mobile Number & Email ID'],
      mr: ['आधार कार्ड व पॅन कार्ड', '१०वी उत्तीर्ण प्रमाणपत्र (ECNR साठी)', 'जन्म दाखला / शाळा सोडल्याचा दाखला', 'मोबाईल नंबर व ईमेल'],
    },
    tags: ['passport', 'visa', 'पासपोर्ट', 'व्हिसा'],
  },
  {
    id: 'driving-licence-rto',
    code: '10',
    category: 'govt',
    portal: 'Parivahan Sewa / Sarathi',
    title: {
      en: 'Driving Licence & RTO Online Forms',
      mr: 'ड्रायव्हिंग लायसन्स व आर.टी.ओ. फॉर्म',
    },
    summary: {
      en: 'Learning Licence, Permanent DL, Renewal, Address Change, Vehicle RC Print & RTO fee challans.',
      mr: 'लर्निंग लायसन्स, पक्के ड्रायव्हिंग लायसन्स, नूतनीकरण, वाहन आर.सी. व आर.टी.ओ. चलन सेवा.',
    },
    documents: {
      en: ['Aadhaar Card (with linked mobile)', 'Passport Photo & Signature', 'Age & Address Proof', 'Medical Form 1A (if age 40+ or renewal)'],
      mr: ['आधार कार्ड (मोबाईल लिंक)', 'फोटो व सही', 'वय व पत्त्याचा पुरावा', 'मेडिकल फॉर्म 1A (वय ४०+ असल्यास)'],
    },
    tags: ['driving licence', 'rto', 'parivahan', 'dl', 'ड्रायव्हिंग लायसन्स'],
  },
  {
    id: 'ayushman-eshram-labour',
    code: '11',
    category: 'govt',
    portal: 'PMJAY / e-Shram / Mahakamgar',
    title: {
      en: 'Ayushman Bharat, e-Shram & Labour Card',
      mr: 'आयुष्मान भारत, ई-श्रम व कामगार कार्ड',
    },
    summary: {
      en: 'PMJAY Ayushman Health Card e-KYC & download, e-Shram registration, and Bandhkam Kamgar portal filing.',
      mr: 'आयुष्मान आरोग्य कार्ड e-KYC व प्रिंट, ई-श्रम कार्ड व बांधकाम कामगार नोंदणी/नूतनीकरण.',
    },
    documents: {
      en: ['Aadhaar Card & Ration Card', 'Bank Passbook (IFSC visible)', '90-Day Work Certificate (for Bandhkam Kamgar)'],
      mr: ['आधार कार्ड व रेशन कार्ड', 'बँक पासबुक', '९० दिवस कामाचा दाखला (बांधकाम कामगारसाठी)'],
    },
    tags: ['ayushman', 'eshram', 'labour', 'kamgar', 'आयुष्मान', 'ई-श्रम'],
  },
  {
    id: 'govt-job-forms',
    code: '12',
    category: 'jobs',
    portal: 'MPSC / Police / SSC / IBPS / RRB',
    featured: true,
    title: {
      en: 'Police, Talathi, Circle & Govt Job Forms',
      mr: 'पोलीस, तलाठी, सर्कल व सरकारी नोकरी अर्ज',
    },
    summary: {
      en: 'Accurate form filling, photo-signature resizing, document PDF merging & exam fee payment for all recruitments.',
      mr: 'पोलीस भरती, तलाठी, ग्रामसेवक, वनरक्षक, SSC, रेल्वे व सर्व सरकारी भरती अर्ज अचूक भरून मिळतील.',
    },
    documents: {
      en: ['Aadhaar Card & Passport Photo + Signature', '10th / 12th / Graduation Marksheets', 'Caste, Non-Creamy Layer, Domicile (as per post)', 'MS-CIT / Typing / Experience Certificates (if required)'],
      mr: ['आधार कार्ड, फोटो व सही', '१०वी / १२वी / पदवी गुणपत्रके', 'जात, नॉन-क्रिमिलेयर, अधिवास दाखला', 'MS-CIT / टायपिंग प्रमाणपत्र (लागू असल्यास)'],
    },
    tags: ['job', 'police bharti', 'talathi', 'circle', 'shipai', 'नोकरी', 'भरती'],
  },
  {
    id: 'board-college-forms',
    code: '13',
    category: 'jobs',
    portal: 'MSBSHSE / KBCNMU / CET Cell',
    title: {
      en: '10th/12th Board & College Admission Forms',
      mr: '१०वी / १२वी परीक्षा व महाविद्यालय प्रवेश फॉर्म',
    },
    summary: {
      en: 'HSC/SSC regular & private forms, ITI, Diploma, BA/BSc/BCom university admissions & CET registrations.',
      mr: '१०वी/१२वी बोर्ड फॉर्म, ITI, डिप्लोमा, पदवी प्रवेश अर्ज व CET नोंदणी.',
    },
    documents: {
      en: ['Previous Year Marksheet & School LC', 'Aadhaar Card & APAAR / ABC ID (if applicable)', 'Caste / Income Certificate (for fee concession)', 'Passport Photo & Signature'],
      mr: ['मागील वर्षाचे गुणपत्रक व शाळा दाखला (LC)', 'आधार कार्ड व ABC/APAAR आयडी', 'जात / उत्पन्न दाखला', 'पासपोर्ट फोटो व सही'],
    },
    tags: ['10th', '12th', 'college', 'admission', 'cet', 'महाविद्यालय', 'प्रवेश'],
  },
  {
    id: 'rte-navodaya',
    code: '14',
    category: 'jobs',
    portal: 'RTE Maharashtra / NVS',
    title: {
      en: '25% RTE & Navodaya Vidyalaya Admission',
      mr: '२५% आर.टी.ई. व नवोदय विद्यालय प्रवेश अर्ज',
    },
    summary: {
      en: '25% RTE free school admission online lottery forms and Jawahar Navodaya Vidyalaya CET applications.',
      mr: '२५% RTE मोफत प्रवेश लॉटरी अर्ज आणि जवाहर नवोदय विद्यालय प्रवेश परीक्षा फॉर्म.',
    },
    documents: {
      en: ['Student Birth Certificate & Photo', 'Parent Aadhaar & Address Proof (Google Pin check for RTE)', 'Income / Caste Certificate (as per category)', 'Headmaster Certificate (for Navodaya)'],
      mr: ['विद्यार्थ्याचा जन्म दाखला व फोटो', 'पालकांचे आधार व पत्त्याचा पुरावा', 'उत्पन्न / जात दाखला', 'मुख्याध्यापक प्रमाणपत्र (नवोदयसाठी)'],
    },
    tags: ['rte', 'navodaya', 'school', 'आरटीई', 'नवोदय'],
  },
  {
    id: 'employment-card',
    code: '15',
    category: 'jobs',
    portal: 'Mahaswayam Rojgar',
    title: {
      en: 'Employment Exchange Card Registration',
      mr: 'एम्प्लॉयमेंट (रोजगार) कार्ड नोंदणी व नूतनीकरण',
    },
    summary: {
      en: 'Mahaswayam Skill Development & Employment Card registration, qualification update, and renewal.',
      mr: 'महास्वयंम रोजगार नोंदणी कार्ड तयार करणे, शिक्षण अद्ययावत करणे व नूतनीकरण.',
    },
    documents: {
      en: ['Aadhaar Card', 'All Educational Marksheets & Certificates', 'Caste / Domicile Certificate (optional)', 'Active Mobile Number & Email'],
      mr: ['आधार कार्ड', 'सर्व शैक्षणिक गुणपत्रके व प्रमाणपत्रे', 'जात / अधिवास दाखला', 'मोबाईल नंबर व ईमेल'],
    },
    tags: ['employment', 'mahaswayam', 'rojgar', 'एम्प्लॉयमेंट'],
  },
  {
    id: 'mahadbt-scholarship',
    code: '16',
    category: 'schemes',
    portal: 'MahaDBT Portal',
    featured: true,
    title: {
      en: 'MahaDBT Scholarship & Renewal (Mudatwadh)',
      mr: 'महा डीबीटी शिष्यवृत्ती व मुदतवाढ अर्ज',
    },
    summary: {
      en: 'Post-Matric, OBC/SC/ST/VJNT/EBC scholarships, hostel allowance, Aadhaar bank NPCI check & renewal.',
      mr: 'पोस्ट मॅट्रिक, ओबीसी/एससी/एसटी/ईबीसी शिष्यवृत्ती, वसतिगृह भत्ता, बँक NPCI तपासणी व मुदतवाढ.',
    },
    documents: {
      en: ['Aadhaar Card & Aadhaar-seeded Bank Passbook', 'Current Year Fee Receipt & Bonafide Certificate', 'Tehsil Income Certificate & Caste/Validity', '10th/12th & Last Year Marksheet', 'Ration Card & Hostel Certificate (if applicable)'],
      mr: ['आधार कार्ड व आधार-लिंक बँक पासबुक', 'चालू वर्षाची फी पावती व बोनाफाईड', 'उत्पन्न दाखला व जात प्रमाणपत्र/वैधता', 'मागील वर्षाचे गुणपत्रक', 'रेशन कार्ड व वसतिगृह दाखला (असल्यास)'],
    },
    tags: ['mahadbt', 'scholarship', 'mudatwadh', 'शिष्यवृत्ती', 'महाडीबीटी'],
  },
  {
    id: 'farmer-schemes',
    code: '17',
    category: 'schemes',
    portal: 'PM-Kisan / PMFBY / Mahadbt Farmer',
    title: {
      en: 'PM-Kisan, Crop Insurance (Pik Vima) & Farmer Desk',
      mr: 'पीएम किसान, पीक विमा व शेतकरी योजना',
    },
    summary: {
      en: 'PM-Kisan e-KYC, beneficiary status check, Crop Insurance (PMFBY) filing & MahaDBT Agri subsidy forms.',
      mr: 'पीएम किसान e-KYC व हप्ता तपासणी, पीक विमा अर्ज व कृषी योजना ऑनलाईन अर्ज.',
    },
    documents: {
      en: ['7/12 & 8A Land Extract', 'Aadhaar Card & Bank Passbook', 'Crop Sowing Declaration (Pik Pera)', 'Aadhaar-linked Mobile Number'],
      mr: ['७/१२ व ८-अ उतारा', 'आधार कार्ड व बँक पासबुक', 'पीक पेरा स्वयंघोषणापत्र', 'मोबाईल नंबर'],
    },
    tags: ['pm kisan', 'pik vima', 'farmer', 'agriculture', 'शेतकरी', 'पीक विमा'],
  },
  {
    id: 'sarkari-yojana-kendra',
    code: '18',
    category: 'schemes',
    portal: 'Maharashtra & Central Portals',
    title: {
      en: 'Sarkari Yojana Guidance & Online Filing',
      mr: 'सरकारी योजना मार्गदर्शन व ऑनलाईन अर्ज',
    },
    summary: {
      en: 'Guidance and online applications for state & central citizen welfare, women, senior citizen & housing schemes.',
      mr: 'राज्य व केंद्र शासनाच्या सर्व कल्याणकारी योजनांची माहिती, पात्रता तपासणी व ऑनलाईन अर्ज.',
    },
    documents: {
      en: ['Aadhaar Card & Ration Card', 'Bank Passbook (Aadhaar/NPCI seeded)', 'Income / Residence Proof', 'Scheme-specific Supporting Documents'],
      mr: ['आधार कार्ड व रेशन कार्ड', 'बँक पासबुक', 'उत्पन्न / रहिवासी पुरावा', 'योजनेनुसार आवश्यक कागदपत्रे'],
    },
    tags: ['yojana', 'scheme', 'ladki bahin', 'sarkari', 'सरकारी योजना'],
  },
  {
    id: 'sbi-aeps-cash',
    code: '19',
    category: 'banking',
    portal: 'SBI Customer Service Point (CSP 16376884)',
    featured: true,
    title: {
      en: 'SBI CSP Aadhaar Cash Withdrawal (AePS)',
      mr: 'SBI ग्राहक सेवा केंद्र — आधारद्वारे रोख रक्कम',
    },
    summary: {
      en: 'Instant biometric Aadhaar cash withdrawal & mini statement for SBI and all AePS-enabled bank accounts.',
      mr: 'आधार कार्ड व अंगठा लावून कोणत्याही बँक खात्यातून सुरक्षित रोख रक्कम काढण्याची सुविधा.',
    },
    documents: {
      en: ['12-Digit Aadhaar Number', 'Bank Name (must be Aadhaar/NPCI linked)', 'Biometric Fingerprint Verification at Counter'],
      mr: ['१२ अंकी आधार क्रमांक', 'बँकेचे नाव (आधार लिंक असलेले)', 'काउंटरवर अंगठ्याची बायोमेट्रिक पडताळणी'],
    },
    tags: ['sbi', 'csp', 'aeps', 'cash withdrawal', 'बँकिंग', 'रोख'],
  },
  {
    id: 'sbi-deposit-transfer',
    code: '20',
    category: 'banking',
    portal: 'SBI CSP / DMT',
    title: {
      en: 'Cash Deposit & Instant Money Transfer',
      mr: 'खात्यात रक्कम भरणे व मनी ट्रान्सफर',
    },
    summary: {
      en: 'SBI cash deposit, instant domestic money transfer to any bank account in India, and transaction slip.',
      mr: 'SBI खात्यात पैसे भरणे आणि भारतातील कोणत्याही बँक खात्यात तत्काळ मनी ट्रान्सफर सुविधा.',
    },
    documents: {
      en: ['Receiver Bank Account Number & IFSC Code', 'Sender Aadhaar / Mobile Number for Verification'],
      mr: ['लाभार्थ्याचा बँक खाते क्रमांक व IFSC कोड', 'पाठवणाऱ्याचा मोबाईल नंबर / आधार'],
    },
    tags: ['deposit', 'money transfer', 'dmt', 'sbi', 'मनी ट्रान्सफर'],
  },
  {
    id: 'sbi-account-balance',
    code: '21',
    category: 'banking',
    portal: 'SBI CSP Ghodgaon',
    title: {
      en: 'Balance Enquiry, Mini Statement & New Account',
      mr: 'शिल्लक तपासणी, मिनी स्टेटमेंट व नवीन खाते',
    },
    summary: {
      en: 'Check account balance via Aadhaar/ATM, print mini statement, or get assistance opening a new SBI CSP account.',
      mr: 'खाते शिल्लक तपासणी, मिनी स्टेटमेंट व नवीन जन-धन / बचत खाते उघडण्यासाठी मदत.',
    },
    documents: {
      en: ['Aadhaar Card & PAN Card (for new account)', 'Passport Photographs', 'Active Mobile Number'],
      mr: ['आधार कार्ड व पॅन कार्ड (नवीन खात्यासाठी)', 'पासपोर्ट फोटो', 'सुरू असलेला मोबाईल नंबर'],
    },
    tags: ['account', 'balance', 'sbi', 'खाते', 'शिल्लक'],
  },
  {
    id: 'loan-emi-fastag',
    code: '22',
    category: 'banking',
    portal: 'BBPS / FASTag',
    title: {
      en: 'Loan EMI Payment & FASTag Recharge',
      mr: 'लोन ई.एम.आय. भरणा व फास्टॅग सेवा',
    },
    summary: {
      en: 'Monthly bike/tractor/personal loan EMI payment with official receipt, plus FASTag issuance & recharge.',
      mr: 'गाडी/कर्ज लोन हप्ता भरणा पावतीसह आणि नवीन फास्टॅग व रिचार्ज सेवा.',
    },
    documents: {
      en: ['Loan Account Number / Registered Mobile', 'Vehicle RC & Mobile (for FASTag)'],
      mr: ['लोन खाते क्रमांक / मोबाईल नंबर', 'गाडीचे आर.सी. बुक (फास्टॅगसाठी)'],
    },
    tags: ['loan', 'emi', 'fastag', 'लोन', 'फास्टॅग'],
  },
  {
    id: 'insurance-services',
    code: '23',
    category: 'banking',
    portal: 'SBI / CSC Insurance Desk',
    title: {
      en: 'Vehicle Insurance, PMJJBY, PMSBY & Life Cover',
      mr: 'गाडी विमा, पीएम सुरक्षा विमा व सर्व इन्शुरन्स',
    },
    summary: {
      en: 'Two-wheeler/four-wheeler/tractor insurance policy print, PMJJBY, PMSBY & Atal Pension Yojana enrollment.',
      mr: 'दुचाकी/चारचाकी/ट्रॅक्टर गाडी विमा पॉलिसी आणि प्रधानमंत्री जीवन ज्योती, सुरक्षा विमा योजना.',
    },
    documents: {
      en: ['Vehicle RC Book & Old Policy Copy', 'Aadhaar Card & Bank Passbook (for PMJJBY/PMSBY/APY)', 'Nominee Details'],
      mr: ['गाडीचे आर.सी. बुक व जुनी पॉलिसी', 'आधार कार्ड व बँक पासबुक', 'वारसदाराची माहिती'],
    },
    tags: ['insurance', 'vima', 'vehicle', 'pmjjby', 'pmsby', 'विमा', 'गाडी विमा'],
  },
  {
    id: 'shop-act',
    code: '24',
    category: 'business',
    portal: 'Mahakamgar / Maharashtra Labour',
    featured: true,
    title: {
      en: 'Shop Act Licence (Gumasta Registration)',
      mr: 'शॉप अ‍ॅक्ट लायसन्स (गुमास्ता परवाना)',
    },
    summary: {
      en: 'Form F Intimation / Shop & Establishment certificate for retail shops, clinics, offices & bank loans.',
      mr: 'दुकाने, व्यवसाय व बँक कर्जासाठी अधिकृत शॉप अ‍ॅक्ट लायसन्स तत्काळ मिळवून दिले जाईल.',
    },
    documents: {
      en: ['Owner Aadhaar Card & PAN Card', 'Passport Photo & Signature Scan', 'Shop Address Proof (Light Bill / Rent Agreement)', 'Shop Photo with Marathi Nameplate (if required)'],
      mr: ['मालकाचे आधार व पॅन कार्ड', 'फोटो व सही', 'दुकानाचा पत्ता पुरावा (वीज बिल / भाडे करार)', 'दुकानाच्या पाटीसह फोटो'],
    },
    tags: ['shop act', 'gumasta', 'licence', 'शॉप अ‍ॅक्ट'],
  },
  {
    id: 'udyam-aadhaar',
    code: '25',
    category: 'business',
    portal: 'Udyam Registration (MSME)',
    title: {
      en: 'Udyam Aadhaar (MSME Registration)',
      mr: 'उद्योग आधार (MSME नोंदणी प्रमाणपत्र)',
    },
    summary: {
      en: 'Official MSME Udyam certificate for small businesses, shops, workshops & Mudra/subsidy loan applications.',
      mr: 'छोट्या उद्योगांसाठी, दुकानांसाठी व मुद्रा कर्ज/सबसिडीसाठी अधिकृत उद्योग आधार प्रमाणपत्र.',
    },
    documents: {
      en: ['Aadhaar Card (linked to mobile)', 'PAN Card & Bank Account Details (Account + IFSC)', 'Business Name, Start Date & Activity Details'],
      mr: ['आधार कार्ड (मोबाईल लिंक)', 'पॅन कार्ड व बँक खाते तपशील', 'व्यवसायाचे नाव व माहिती'],
    },
    tags: ['udyam', 'msme', 'udyog aadhar', 'उद्योग आधार'],
  },
  {
    id: 'food-licence-fssai',
    code: '26',
    category: 'business',
    portal: 'FoSCoS FSSAI',
    title: {
      en: 'Food Licence (FSSAI Registration)',
      mr: 'फूड लायसन्स (FSSAI नोंदणी)',
    },
    summary: {
      en: 'FSSAI Basic Registration & Renewal for grocery stores, hotels, dairy, bakeries & food businesses.',
      mr: 'किराणा दुकान, हॉटेल, डेअरी, बेकरी व अन्न व्यवसायांसाठी अधिकृत फूड लायसन्स.',
    },
    documents: {
      en: ['Aadhaar Card & PAN Card', 'Passport Photo', 'Business Premises Light Bill / Rent Agreement', 'Food Category List'],
      mr: ['आधार व पॅन कार्ड', 'पासपोर्ट फोटो', 'व्यवसायाचे वीज बिल / भाडे करार', 'अन्न पदार्थांची यादी'],
    },
    tags: ['food licence', 'fssai', 'फूड लायसन्स'],
  },
  {
    id: 'itr-prof-tax',
    code: '27',
    category: 'business',
    portal: 'Income Tax / MahaGST',
    title: {
      en: 'Income Tax Return (ITR) & Professional Tax',
      mr: 'आय.टी. रिटर्न (ITR) व व्यवसाय कर सेवा',
    },
    summary: {
      en: 'ITR filing assistance for salaried, business & loan files along with Professional Tax (PTEC) guidance.',
      mr: 'पगारदार, व्यावसायिक व बँक कर्जासाठी आय.टी. रिटर्न (ITR) व व्यवसाय कर नोंदणी मदत.',
    },
    documents: {
      en: ['PAN Card & Aadhaar Card', 'Bank Statements (1st April to 31st March)', 'Form 16 / Salary Slips / Business Income Summary'],
      mr: ['पॅन कार्ड व आधार कार्ड', 'बँक स्टेटमेंट (संपूर्ण आर्थिक वर्षाचे)', 'फॉर्म १६ / पगार स्लिप / व्यवसाय हिशोब'],
    },
    tags: ['itr', 'income tax', 'professional tax', 'आयटी रिटर्न', 'व्यवसाय कर'],
  },
  {
    id: 'local-permissions',
    code: '28',
    category: 'business',
    portal: 'Local / ZP / Police Desk',
    title: {
      en: 'Event, Loudspeaker, ZP Health & Registration Help',
      mr: 'लग्नसमारंभ, ध्वनी प्रदूषण, जि.प. आरोग्य परवाना व दस्तऐवज',
    },
    summary: {
      en: 'Online forms for wedding/function permission, sound/loudspeaker permit, ZP health licence & document registration help.',
      mr: 'लग्नसमारंभ परवानगी, ध्वनी प्रदूषण परवाना, जि.प. आरोग्य परवाना व दस्तऐवज नोंदणी मदत.',
    },
    documents: {
      en: ['Applicant Aadhaar Card & Photo', 'Event Date, Venue & Police Station / Gram Panchayat NOC', 'Supporting Application Letter'],
      mr: ['अर्जदाराचे आधार व फोटो', 'कार्यक्रमाचा दिनांक, ठिकाण व ना-हरकत प्रमाणपत्र', 'नमुना अर्ज'],
    },
    tags: ['loudspeaker', 'marriage', 'zp', 'health', 'dastavej', 'परवाना', 'लग्नसमारंभ'],
  },
  {
    id: 'ticket-booking',
    code: '29',
    category: 'utility',
    portal: 'IRCTC / Bus / Airline Desk',
    title: {
      en: 'Train, Bus & Flight e-Ticket Booking',
      mr: 'रेल्वे, बस व विमान ई-तिकीट बुकिंग',
    },
    summary: {
      en: 'Confirmed/Tatkal Railway tickets, luxury/MSRTC bus tickets, and domestic flight bookings with instant printed copy.',
      mr: 'रेल्वे तिकीट, बस तिकीट व विमान तिकीट बुकिंग तत्काळ प्रिंटसह.',
    },
    documents: {
      en: ['Passenger Full Name, Age & Gender', 'Travel Date, Source & Destination', 'Mobile Number for e-Ticket SMS'],
      mr: ['प्रवाशाचे पूर्ण नाव व वय', 'प्रवासाची तारीख व ठिकाण', 'तिकीट मेसेजसाठी मोबाईल नंबर'],
    },
    tags: ['ticket', 'train', 'railway', 'bus', 'flight', 'तिकीट', 'रेल्वे'],
  },
  {
    id: 'bills-recharge',
    code: '30',
    category: 'utility',
    portal: 'MSEDCL / BBPS',
    title: {
      en: 'MSEDCL Electricity Bill & Mobile/DTH Recharge',
      mr: 'महावितरण विज बिल भरणा व रिचार्ज',
    },
    summary: {
      en: 'Pay MSEDCL (Mahavitaran) home/agriculture/shop electricity bills, gas/water bills & mobile/DTH recharges.',
      mr: 'महावितरणचे घरगुती/शेती/दुकानाचे वीज बिल भरणा, गॅस बिल व मोबाईल/डिश रिचार्ज.',
    },
    documents: {
      en: ['Consumer Number & Billing Unit (BU) Code', 'Old Electricity Bill Copy'],
      mr: ['ग्राहक क्रमांक (Consumer No.) व BU कोड', 'जुने वीज बिल प्रत'],
    },
    tags: ['electricity', 'bill', 'mseb', 'msedcl', 'recharge', 'विजबिल', 'रिचार्ज'],
  },
  {
    id: 'print-xerox-typing',
    code: '31',
    category: 'utility',
    portal: 'In-Shop Counter Desk',
    featured: true,
    title: {
      en: 'Xerox, Colour/Mobile Print, Scan & Marathi/English Typing',
      mr: 'झेरॉक्स, कलर/मोबाईल प्रिंट, स्कॅनिंग व मराठी-इंग्रजी टायपिंग',
    },
    summary: {
      en: 'High-clarity Xerox, Colour Print, direct WhatsApp/Mobile Print, PDF Scanning & Marathi/English document typing.',
      mr: 'स्पष्ट झेरॉक्स, कलर प्रिंट, व्हॉट्सअ‍ॅप/मोबाईल प्रिंट, डॉक्युमेंट स्कॅनिंग व मराठी/इंग्रजी टायपिंग.',
    },
    documents: {
      en: ['Send PDF/Photo directly on WhatsApp (8956647264) for Mobile Print', 'Bring original documents for clean scanning or Xerox'],
      mr: ['मोबाईल प्रिंटसाठी 8956647264 वर WhatsApp वर फाईल पाठवा', 'स्कॅनिंग व झेरॉक्ससाठी मूळ कागदपत्रे सोबत आणा'],
    },
    tags: ['xerox', 'print', 'mobile print', 'color print', 'scan', 'typing', 'marathi', 'झेरॉक्स', 'टायपिंग'],
  },
];
