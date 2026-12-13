// Every physical object Right Ads prints, fits or installs.
// Each product has a 3D model name, a name and a short line in English, Hindi and Telugu.
export const serviceGroups = [
  {
    id: 'outdoor',
    accent: '#4f7bff',
    name: { en: 'Outdoor advertising', hi: 'आउटडोर विज्ञापन', te: 'అవుట్‌డోర్ ప్రకటనలు' },
    intro: {
      en: 'Street level, city wide. Built to be read from a moving vehicle.',
      hi: 'सड़क से शहर तक। चलती गाड़ी से भी साफ़ दिखे।',
      te: 'రోడ్డు నుంచి నగరం వరకు. కదిలే వాహనం నుంచి కూడా స్పష్టంగా కనిపిస్తుంది.'
    },
    products: [
      { id: 'hoarding', model: 'hoarding', name: { en: 'Hoardings', hi: 'होर्डिंग', te: 'హోర్డింగ్‌లు' }, desc: { en: 'BIG FORMAT. BUILT TO LAST.', hi: 'बड़ा आकार। टिकाऊ निर्माण।', te: 'పెద్ద సైజు. మన్నికైన నిర్మాణం.' } },
      { id: 'blacklight', model: 'blacklight', name: { en: 'Blacklight boards', hi: 'ब्लैकलाइट बोर्ड', te: 'బ్లాక్‌లైట్ బోర్డులు' }, desc: { en: 'GLOWS AFTER DARK.', hi: 'रात में भी चमकता है।', te: 'రాత్రిపూట కూడా మెరుస్తుంది.' } },
      { id: 'auto-rickshaw', model: 'auto', name: { en: 'Auto rickshaw ads', hi: 'ऑटो रिक्शा विज्ञापन', te: 'ఆటో రిక్షా ప్రకటనలు' }, desc: { en: 'YOUR BRAND ON THE MOVE.', hi: 'चलते-फिरते आपका ब्रांड।', te: 'తిరిగే ప్రతి చోట మీ బ్రాండ్.' } },
      { id: 'bus-branding', model: 'vehicle', name: { en: 'Bus & vehicle branding', hi: 'बस और वाहन ब्रांडिंग', te: 'బస్సు & వాహన బ్రాండింగ్' }, desc: { en: 'FULL WRAP, ALL SIDES.', hi: 'पूरी बस पर, चारों तरफ़।', te: 'బస్సు అంతటా, అన్ని వైపులా.' } },
      { id: 'wall-painting', model: 'mural', name: { en: 'Wall painting & murals', hi: 'दीवार पेंटिंग और म्यूरल', te: 'గోడ పెయింటింగ్ & మ్యూరల్స్' }, desc: { en: 'PAINTED WHERE PEOPLE WALK.', hi: 'जहाँ लोग चलते हैं, वहीं रंग।', te: 'జనం నడిచే చోటే రంగులు.' } }
    ]
  },
  {
    id: 'signage',
    accent: '#22d3ee',
    name: { en: 'Signs & boards', hi: 'साइन और बोर्ड', te: 'సైన్‌లు & బోర్డులు' },
    intro: {
      en: 'Shop fronts, offices and sites. Every board made to survive the weather.',
      hi: 'दुकान, ऑफिस और साइट। हर बोर्ड मौसम में टिके।',
      te: 'షాపులు, ఆఫీసులు, సైట్లు. ప్రతి బోర్డు వాతావరణాన్ని తట్టుకుంటుంది.'
    },
    products: [
      { id: 'flex-vinyl', model: 'flex', name: { en: 'Flex & vinyl banners', hi: 'फ्लेक्स और विनाइल बैनर', te: 'ఫ్లెక్స్ & వినైల్ బ్యానర్లు' }, desc: { en: 'BRIGHT COLOUR, CLEAN FINISH.', hi: 'चटख रंग, साफ़ फिनिश।', te: 'మెరిసే రంగులు, శుభ్రమైన ఫినిష్.' } },
      { id: 'flute-board', model: 'flute', name: { en: 'Flute boards', hi: 'फ्लूट बोर्ड', te: 'ఫ్లూట్ బోర్డులు' }, desc: { en: 'LIGHT, STIFF, READY TO HANG.', hi: 'हल्का, मज़बूत, लगाने के लिए तैयार।', te: 'తేలిక, గట్టిగా, వేలాడదీయడానికి సిద్ధం.' } },
      { id: 'one-way-vision', model: 'oneway', name: { en: 'One-way vision film', hi: 'वन-वे विजन फिल्म', te: 'వన్ వే విజన్ ఫిల్మ్' }, desc: { en: 'SEE OUT. STILL ADVERTISE.', hi: 'अंदर से दिखे, बाहर से विज्ञापन।', te: 'లోపలి నుంచి కనిపిస్తుంది, బయట ప్రకటన.' } },
      { id: 'led-glow-board', model: 'glow', name: { en: 'LED glow sign boards', hi: 'एलईडी ग्लो साइन बोर्ड', te: 'LED గ్లో సైన్ బోర్డులు' }, desc: { en: 'OPEN LATE. STILL SEEN.', hi: 'देर रात तक दिखे।', te: 'అర్ధరాత్రి వరకు కనిపిస్తుంది.' } },
      { id: 'acrylic-letters', model: 'acrylic', name: { en: 'Acrylic & 3D letters', hi: 'एक्रिलिक और 3D अक्षर', te: 'యాక్రిలిక్ & 3D అక్షరాలు' }, desc: { en: 'NAME BOARDS WITH DEPTH.', hi: 'गहराई वाले नेम बोर्ड।', te: 'లోతు ఉన్న నేమ్ బోర్డులు.' } },
      { id: 'wall-stickers', model: 'wall', name: { en: 'Digital wall stickers', hi: 'डिजिटल वॉल स्टिकर', te: 'డిజిటల్ వాల్ స్టిక్కర్లు' }, desc: { en: 'PLAIN WALLS, BRANDED.', hi: 'खाली दीवार भी ब्रांड बने।', te: 'ఖాళీ గోడ కూడా బ్రాండ్ అవుతుంది.' } }
    ]
  },
  {
    id: 'stationery',
    accent: '#8b5cf6',
    name: { en: 'Corporate & school print', hi: 'कॉर्पोरेट और स्कूल प्रिंट', te: 'కార్పొరేట్ & స్కూల్ ప్రింట్' },
    intro: {
      en: 'The everyday items that carry your name into every desk and bag.',
      hi: 'रोज़ काम आने वाली चीज़ें, जिन पर आपका नाम रहता है।',
      te: 'మీ పేరు ప్రతి డెస్క్, ప్రతి బ్యాగ్‌లోకి తీసుకెళ్లే రోజువారీ వస్తువులు.'
    },
    products: [
      { id: 'id-cards', model: 'id', name: { en: 'School & staff ID cards', hi: 'स्कूल और स्टाफ आईडी कार्ड', te: 'స్కూల్ & స్టాఫ్ ఐడీ కార్డులు' }, desc: { en: 'PHOTO, PRINT, LANYARD.', hi: 'फोटो, प्रिंट, लेनयार्ड।', te: 'ఫోటో, ప్రింట్, లాన్యార్డ్.' } },
      { id: 'office-files', model: 'file', name: { en: 'Office files & folders', hi: 'ऑफिस फाइल और फोल्डर', te: 'ఆఫీస్ ఫైళ్లు & ఫోల్డర్లు' }, desc: { en: 'BRANDED PAPERWORK.', hi: 'ब्रांड वाला कागज़ी काम।', te: 'బ్రాండ్ ఉన్న పత్రాలు.' } },
      { id: 'book-labels', model: 'label', name: { en: 'School book labels', hi: 'स्कूल बुक लेबल', te: 'స్కూల్ పుస్తక లేబుళ్లు' }, desc: { en: 'A NAME ON EVERY BOOK.', hi: 'हर किताब पर नाम।', te: 'ప్రతి పుస్తకంపై పేరు.' } },
      { id: 'visiting-cards', model: 'cards', name: { en: 'Visiting cards', hi: 'विजिटिंग कार्ड', te: 'విజిటింగ్ కార్డులు' }, desc: { en: 'PREMIUM CARD STOCK.', hi: 'प्रीमियम कार्ड स्टॉक।', te: 'ప్రీమియం కార్డ్ స్టాక్.' } },
      { id: 'letterheads', model: 'letterhead', name: { en: 'Letterheads & bill books', hi: 'लेटरहेड और बिल बुक', te: 'లెటర్‌హెడ్లు & బిల్ బుక్స్' }, desc: { en: 'YOUR NAME ON EVERY PAGE.', hi: 'हर पन्ने पर आपका नाम।', te: 'ప్రతి పేజీపై మీ పేరు.' } }
    ]
  },
  {
    id: 'marketing',
    accent: '#f59e0b',
    name: { en: 'Marketing print', hi: 'मार्केटिंग प्रिंट', te: 'మార్కెటింగ్ ప్రింట్' },
    intro: {
      en: 'Handouts, catalogues and calendars people keep on the desk.',
      hi: 'हाथ में देने वाली चीज़ें, जो डेस्क पर रह जाती हैं।',
      te: 'చేతికి ఇచ్చేవి, డెస్క్‌పై ఉండిపోయేవి.'
    },
    products: [
      { id: 'offset', model: 'offset', name: { en: 'Multi-colour offset printing', hi: 'मल्टी-कलर ऑफ़सेट प्रिंटिंग', te: 'మల్టీ కలర్ ఆఫ్‌సెట్ ప్రింటింగ్' }, desc: { en: 'SHARP COLOUR IN BULK.', hi: 'बड़ी मात्रा में साफ़ रंग।', te: 'ఎక్కువ పరిమాణంలో స్పష్టమైన రంగులు.' } },
      { id: 'brochures', model: 'brochure', name: { en: 'Brochures & catalogues', hi: 'ब्रोशर और कैटलॉग', te: 'బ్రోచర్లు & కేటలాగ్‌లు' }, desc: { en: 'A STORY IN THE HAND.', hi: 'हाथ में कहानी।', te: 'చేతిలో కథ.' } },
      { id: 'pamphlets', model: 'pamphlet', name: { en: 'Pamphlets & flyers', hi: 'पैम्फलेट और फ्लायर', te: 'పాంప్లెట్లు & ఫ్లైయర్లు' }, desc: { en: 'SMALL PAPER, WIDE REACH.', hi: 'छोटा पन्ना, बड़ा दायरा।', te: 'చిన్న కాగితం, పెద్ద చేరిక.' } },
      { id: 'calendars', model: 'calendar', name: { en: 'Calendar printing', hi: 'कैलेंडर प्रिंटिंग', te: 'క్యాలెండర్ ప్రింటింగ్' }, desc: { en: 'ON THE WALL ALL YEAR.', hi: 'साल भर दीवार पर।', te: 'ఏడాదంతా గోడపై.' } },
      { id: 'bill-books', model: 'billbook', name: { en: 'Bill books & vouchers', hi: 'बिल बुक और वाउचर', te: 'బిల్ బుక్స్ & వౌచర్లు' }, desc: { en: 'PRINTED TO BE WRITTEN ON.', hi: 'लिखने के लिए तैयार।', te: 'రాయడానికి సిద్ధంగా.' } }
    ]
  },
  {
    id: 'gifts',
    accent: '#f43f5e',
    name: { en: 'Promotional gifts', hi: 'प्रमोशनल गिफ्ट', te: 'ప్రమోషనల్ గిఫ్ట్‌లు' },
    intro: {
      en: 'Small objects that stay on a desk, in a bag or on a key ring for years.',
      hi: 'छोटी चीज़ें, जो सालों तक डेस्क, बैग या चाबी के साथ रहती हैं।',
      te: 'చిన్న వస్తువులు, ఏళ్ల తరబడి డెస్క్, బ్యాగ్ లేదా కీ రింగ్‌లో ఉండేవి.'
    },
    products: [
      { id: 'mugs', model: 'mug', name: { en: 'Printed mugs', hi: 'प्रिंटेड मग', te: 'ప్రింటెడ్ మగ్‌లు' }, desc: { en: 'COFFEE AND YOUR LOGO.', hi: 'चाय के साथ आपका लोगो।', te: 'టీతో పాటు మీ లోగో.' } },
      { id: 'pens', model: 'pen', name: { en: 'Branded pens', hi: 'ब्रांडेड पेन', te: 'బ్రాండెడ్ పెన్నులు' }, desc: { en: 'WRITTEN WITH EVERY DAY.', hi: 'रोज़ लिखा जाने वाला पेन।', te: 'రోజూ రాసే పెన్ను.' } },
      { id: 'keychain', model: 'keychain', name: { en: 'Custom keychains', hi: 'कस्टम कीचेन', te: 'కస్టమ్ కీచెయిన్‌లు' }, desc: { en: 'SMALL, CARRIED, REMEMBERED.', hi: 'छोटा, जेब में, याद में।', te: 'చిన్నది, జేబులో, గుర్తుండేది.' } },
      { id: 'umbrellas', model: 'umbrella', name: { en: 'Branded umbrellas', hi: 'ब्रांडेड छाता', te: 'బ్రాండెడ్ గొడుగులు' }, desc: { en: 'SEEN IN EVERY RAIN.', hi: 'हर बारिश में दिखे।', te: 'ప్రతి వర్షంలో కనిపిస్తుంది.' } },
      { id: 'bags', model: 'bag', name: { en: 'Printed bags', hi: 'प्रिंटेड बैग', te: 'ప్రింటెడ్ బ్యాగ్‌లు' }, desc: { en: 'CARRIED THROUGH THE MARKET.', hi: 'बाज़ार में साथ चले।', te: 'మార్కెట్ అంతా తిరుగుతుంది.' } }
    ]
  },
  {
    id: 'events',
    accent: '#10b981',
    name: { en: 'Events & display', hi: 'इवेंट और डिस्प्ले', te: 'ఈవెంట్స్ & డిస్‌ప్లే' },
    intro: {
      en: 'Openings, exhibitions and campaigns: the display items that stand up.',
      hi: 'उद्घाटन, प्रदर्शनी और कैंपेन: खड़े रहने वाले डिस्प्ले।',
      te: 'ప్రారంభోత్సవాలు, ఎగ్జిబిషన్లు, క్యాంపెయిన్లు: నిలబడే డిస్‌ప్లేలు.'
    },
    products: [
      { id: 'standees', model: 'standee', name: { en: 'Standees & roll-up banners', hi: 'स्टैंडी और रोल-अप बैनर', te: 'స్టాండీలు & రోల్ అప్ బ్యానర్లు' }, desc: { en: 'UP IN SECONDS.', hi: 'सेकंडों में तैयार।', te: 'సెకన్లలో సిద్ధం.' } },
      { id: 'flags', model: 'flag', name: { en: 'Flags & bunting', hi: 'झंडे और बंटिंग', te: 'జెండాలు & బంటింగ్' }, desc: { en: 'COLOUR IN THE AIR.', hi: 'हवा में रंग।', te: 'గాలిలో రంగులు.' } },
      { id: 'backdrops', model: 'backdrop', name: { en: 'Backdrops & welcome boards', hi: 'बैकड्रॉप और स्वागत बोर्ड', te: 'బ్యాక్‌డ్రాప్‌లు & స్వాగત బోర్డులు' }, desc: { en: 'THE PHOTO EVERYONE TAKES.', hi: 'वह फोटो जो सब लेते हैं।', te: 'అందరూ తీసేకునే ఫోటో.' } }
    ]
  }
];

export const allProducts = serviceGroups.flatMap(group =>
  group.products.map(product => ({ ...product, groupId: group.id, accent: group.accent }))
);

// Supplied example photo shown beside the 3D model.
export const productReferences = {
  hoarding: './assets/hoarding-billboard-01.webp',
  blacklight: './assets/hoarding-billboard-02.webp',
  'auto-rickshaw': './assets/street-hoarding-03.webp',
  'bus-branding': './assets/street-hoarding-03.webp',
  'wall-painting': './assets/hoarding-billboard-02.webp',
  'flex-vinyl': './assets/vinyl-banner.webp',
  'flute-board': './assets/flex-banner.webp',
  'one-way-vision': './assets/wide-format-printing.webp',
  'led-glow-board': './assets/hoarding-billboard-01.webp',
  'acrylic-letters': './assets/wide-format-printing.webp',
  'wall-stickers': './assets/wide-format-printing.webp',
  'id-cards': './assets/business-id-lanyard.webp',
  'office-files': './assets/brochure-catalogues.webp',
  'book-labels': './assets/school-id-cards.webp',
  'visiting-cards': './assets/business-id-card-set.webp',
  letterheads: './assets/brochure-catalogues.webp',
  offset: './assets/offset-printing.webp',
  brochures: './assets/brochure-folded-mockup.webp',
  pamphlets: './assets/promotional-print-items.webp',
  calendars: './assets/promotional-print-items.webp',
  'bill-books': './assets/offset-printing.webp',
  mugs: './assets/promotional-print-items.webp',
  pens: './assets/promotional-print-items.webp',
  keychain: './assets/printed-keychain.webp',
  umbrellas: './assets/promotional-print-items.webp',
  bags: './assets/promotional-print-items.webp',
  standees: './assets/flex-banner.webp',
  flags: './assets/street-hoarding-03.webp',
  backdrops: './assets/hoarding-billboard-01.webp'
};

// Image library. Captions travel with the photo so the three languages stay in step.
export const galleryItems = [
  { src: './assets/hoarding-billboard-01.webp', w: 561, h: 449, caption: { en: 'Hoarding / billboard', hi: 'होर्डिंग / बिलबोर्ड', te: 'హోర్డింగ్ / బిల్‌బోర్డ్' } },
  { src: './assets/hoarding-billboard-02.webp', w: 600, h: 478, caption: { en: 'Outdoor campaign', hi: 'आउटडोर कैंपेन', te: 'అవుట్‌డోర్ క్యాంపెయిన్' } },
  { src: './assets/street-hoarding-03.webp', w: 600, h: 478, caption: { en: 'Street hoarding', hi: 'स्ट्रीट होर्डिंग', te: 'వీధి హోర్డింగ్' } },
  { src: './assets/vinyl-banner.webp', w: 242, h: 193, caption: { en: 'Vinyl banner', hi: 'विनाइल बैनर', te: 'వినైల్ బ్యానర్' } },
  { src: './assets/flex-banner.webp', w: 553, h: 443, caption: { en: 'Flex banner', hi: 'फ्लेक्स बैनर', te: 'ఫ్లెక్స్ బ్యానర్' } },
  { src: './assets/wide-format-printing.webp', w: 516, h: 417, caption: { en: 'Large format print', hi: 'बड़े आकार का प्रिंट', te: 'లార్జ్ ఫార్మాట్ ప్రింట్' } },
  { src: './assets/offset-printing.webp', w: 554, h: 443, caption: { en: 'Offset printing', hi: 'ऑफ़सेट प्रिंटिंग', te: 'ఆఫ్‌సెట్ ప్రింటింగ్' } },
  { src: './assets/business-id-lanyard.webp', w: 563, h: 452, caption: { en: 'Staff ID & lanyard', hi: 'स्टाफ आईडी और लेनयार्ड', te: 'స్టాఫ్ ఐడీ & లాన్యార్డ్' } },
  { src: './assets/school-id-cards.webp', w: 511, h: 405, caption: { en: 'School ID cards', hi: 'स्कूल आईडी कार्ड', te: 'స్కూల్ ఐడీ కార్డులు' } },
  { src: './assets/business-id-card-set.webp', w: 553, h: 443, caption: { en: 'Visiting card set', hi: 'विजिटिंग कार्ड सेट', te: 'విజిటింగ్ కార్డ్ సెట్' } },
  { src: './assets/brochure-folded-mockup.webp', w: 580, h: 464, caption: { en: 'Folded brochure', hi: 'फोल्डेड ब्रोशर', te: 'ఫోల్డెడ్ బ్రోచర్' } },
  { src: './assets/brochure-catalogues.webp', w: 500, h: 395, caption: { en: 'Brochures & catalogues', hi: 'ब्रोशर और कैटलॉग', te: 'బ్రోచర్లు & కేటలాగ్‌లు' } },
  { src: './assets/promotional-print-items.webp', w: 225, h: 183, caption: { en: 'Promotional print', hi: 'प्रमोशनल प्रिंट', te: 'ప్రమోషనల్ ప్రింట్' } },
  { src: './assets/printed-keychain.webp', w: 500, h: 400, caption: { en: 'Printed keychain', hi: 'प्रिंटेड कीचेन', te: 'ప్రింటెడ్ కీచెయిన్' } }
];
