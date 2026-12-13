import {
  aboutEitex, eventDetails, exhibitionModel, networkingPoints, organizerDescription,
  partnerStatusNote, participationBenefits, participationRates, participationRatesNote,
  proposedPartners, sideEvents, sponsorshipNote, sponsorshipPackages, targetAudience,
  targetFigures, targetFiguresNote, targetSectors, whyEitex, workshopTopics,
} from '@/lib/eitex';

const arabicDistrict = 'مصر الجديدة';

export const en = {
  nav: { home: 'Home', about: 'About', exhibition: 'Exhibition', programme: 'Programme', contact: 'Contact', navigation: 'Main navigation', open: 'Open menu', close: 'Close menu', switchTo: 'Switch to Arabic' },
  event: eventDetails,
  home: {
    heroTitle: 'Egypt International', heroTravel: 'Travel & Tourism', heroExpo: 'Expo', explore: 'Explore the exhibition', viewProgramme: 'View the programme', date: 'Date', venue: 'Venue', location: 'Location', hall: 'Hall', triumph: 'Triumph Hotel', monaco: 'Monaco', scroll: 'Follow the journey', scrollLabel: 'Scroll to discover EITEX',
    aboutEyebrow: 'About EITEX', aboutTitle: 'One platform for the business and public sides of travel.', aboutLink: 'Discover our vision and mission',
    modelEyebrow: 'Exhibition model', modelTitle: 'Business meets the travelling public.', sectorsEyebrow: 'Target sectors',
    programmeEyebrow: 'Professional programme', programmeTitle: 'Knowledge, connections, and new opportunities.', programmeDescription: 'EITEX brings experts and specialists together to discuss the key issues and trends shaping tourism and travel.', programmeLink: 'Explore the full programme', workshops: 'Workshops & conferences', networking: 'B2B meetings & networking', sideEvents: 'Side events',
    targetsEyebrow: 'Organizational targets', targetsTitle: 'A focused meeting point for the sector.', finaleEyebrow: 'Be part of EITEX 2027', finaleTitle: 'Take part in shaping the future of tourism and travel.', when: 'When', where: 'Where', organizedBy: 'Organized by', participation: 'Participation options', contactOrganizer: 'Contact the organizer',
  },
  aboutPage: { eyebrow: 'About EITEX 2027', titleStart: "A professional platform for tourism's", titleEmphasis: 'next chapter.', vision: 'Our vision', mission: 'Our mission', why: 'Why EITEX', whyTitle: 'Built to create practical value for the sector.', audience: 'Target audience', audienceTitle: 'Professionals, investors, travellers, and families.', organizer: 'Organizer', impact: 'We Create Impact', contact: 'Contact the organizer', artCaption: 'A world connected by travel' },
  exhibitionPage: { sectors: 'Target sectors', sectorsTitle: 'Eight connected parts of the travel economy.', benefits: 'Participation benefits', benefitsTitle: 'Turn presence into opportunity.', rates: 'Exhibition space & participation rates', ratesTitle: 'Choose the space that fits your presence.', sponsors: 'Sponsorship packages', sponsorsTitle: 'Four levels of partnership.', ask: 'Ask about participation' },
  workshopsPage: { themes: 'Programme themes', themesTitle: 'Five priorities for a changing industry.', networking: 'B2B meetings & networking', networkingTitle: 'Dedicated space for useful business conversations.', networkingDescription: 'A professional area for bilateral meetings and communication between participating and visiting companies.', events: 'Side events', eventsTitle: 'More ways to meet, launch, and connect.', join: 'Join the professional programme at EITEX.', contact: 'Contact Planet Media Hub' },
  contactPage: { eyebrow: 'Contact the organizer', title: 'Every great journey begins with a conversation.', description: 'Whether you want to exhibit, partner, or explore the event, we would love to hear from you.', when: 'When', where: 'Where', call: 'Prefer to call?', formEyebrow: 'Begin the conversation', formTitle: 'Tell us how you would like to take part.', formCaption: 'Share a few details and the EITEX team will follow up with you.', name: 'Name', company: 'Company', position: 'Position', phone: 'Phone number', email: 'Work email', sector: 'Sector', message: 'Message', namePlaceholder: 'Your name', companyPlaceholder: 'Your company', positionPlaceholder: 'Your position', phonePlaceholder: '+20 100 000 0000', emailPlaceholder: 'you@company.com', sectorPlaceholder: 'Select your sector', messagePlaceholder: 'Tell us about your enquiry, goals, or participation plans…', send: 'Send enquiry', sending: 'Sending…', privacy: 'We will use your details to respond to this enquiry.', success: 'Thank you. Your enquiry has been received. Our team will be in touch.', error: 'Your enquiry could not be sent. Please check the details and try again.', wait: 'Please wait a few minutes before sending another enquiry.', formLabel: 'EITEX enquiry form' },
  footer: { headline: 'Meet the world.', emphasis: 'Make connections.', getInTouch: 'Get in touch' },
  data: { aboutEitex, exhibitionModel, networkingPoints, organizerDescription, partnerStatusNote, participationBenefits, participationRates, participationRatesNote, proposedPartners, sideEvents, sponsorshipNote, sponsorshipPackages, targetAudience, targetFigures, targetFiguresNote, targetSectors, whyEitex, workshopTopics },
};

export const ar: typeof en = {
  nav: { home: 'الرئيسية', about: 'عن المعرض', exhibition: 'المعرض', programme: 'البرنامج', contact: 'تواصل معنا', navigation: 'التنقل الرئيسي', open: 'افتح القائمة', close: 'أغلق القائمة', switchTo: 'التبديل إلى الإنجليزية' },
  event: {
    ...eventDetails,
    name: 'إيتكس ٢٠٢٧',
    fullName: 'معرض مصر الدولي للسفر والسياحة',
    dates: '٢٦–٢٧ يناير ٢٠٢٧',
    venue: 'قاعة موناكو، فندق تريومف',
    district: arabicDistrict,
    city: `${arabicDistrict}، مصر`,
    organizer: 'بلانيت ميديا هب',
    organizerTagline: 'نصنع التأثير',
  },
  home: {
    heroTitle: 'معرض مصر الدولي', heroTravel: 'للسفر والسياحة', heroExpo: '', explore: 'استكشف المعرض', viewProgramme: 'اطلع على البرنامج', date: 'الموعد', venue: 'المكان', location: 'الموقع', hall: 'القاعة', triumph: 'فندق تريومف', monaco: 'موناكو', scroll: 'تابع الرحلة', scrollLabel: 'انتقل لاكتشاف إيتكس',
    aboutEyebrow: 'عن إيتكس', aboutTitle: 'منصة واحدة تجمع قطاع الأعمال والجمهور في عالم السفر.', aboutLink: 'تعرف على رؤيتنا ورسالتنا',
    modelEyebrow: 'نموذج المعرض', modelTitle: 'حيث يلتقي قطاع الأعمال بجمهور المسافرين.', sectorsEyebrow: 'القطاعات المستهدفة',
    programmeEyebrow: 'البرنامج المهني', programmeTitle: 'معرفة وعلاقات وفرص جديدة.', programmeDescription: 'يجمع إيتكس الخبراء والمتخصصين لمناقشة أبرز القضايا والاتجاهات التي تشكل مستقبل السياحة والسفر.', programmeLink: 'استكشف البرنامج كاملًا', workshops: 'ورش العمل والمؤتمرات', networking: 'اللقاءات المهنية والتواصل', sideEvents: 'الفعاليات المصاحبة',
    targetsEyebrow: 'الأهداف التنظيمية', targetsTitle: 'ملتقى متخصص يجمع أطراف القطاع.', finaleEyebrow: 'كن جزءًا من إيتكس ٢٠٢٧', finaleTitle: 'شارك في رسم مستقبل السياحة والسفر.', when: 'الموعد', where: 'المكان', organizedBy: 'تنظيم', participation: 'خيارات المشاركة', contactOrganizer: 'تواصل مع المنظم',
  },
  aboutPage: { eyebrow: 'عن إيتكس ٢٠٢٧', titleStart: 'منصة احترافية تفتح للسياحة', titleEmphasis: 'آفاقًا جديدة.', vision: 'رؤيتنا', mission: 'رسالتنا', why: 'لماذا إيتكس؟', whyTitle: 'صُمم ليقدم قيمة حقيقية لقطاع السياحة.', audience: 'الجمهور المستهدف', audienceTitle: 'مهنيون ومستثمرون ومسافرون وعائلات.', organizer: 'المنظم', impact: 'نصنع التأثير', contact: 'تواصل مع المنظم', artCaption: 'عالم يجمعه السفر' },
  exhibitionPage: { sectors: 'القطاعات المستهدفة', sectorsTitle: 'ثمانية قطاعات مترابطة في منظومة السفر والسياحة.', benefits: 'مزايا المشاركة', benefitsTitle: 'حوّل حضورك إلى فرصة.', rates: 'مساحات العرض وأسعار المشاركة', ratesTitle: 'اختر المساحة التي تناسب حضورك.', sponsors: 'باقات الرعاية', sponsorsTitle: 'أربع مستويات للشراكة.', ask: 'استفسر عن المشاركة' },
  workshopsPage: { themes: 'محاور البرنامج', themesTitle: 'خمس أولويات لقطاع دائم التطور.', networking: 'لقاءات الأعمال والتواصل', networkingTitle: 'مساحة مخصصة لحوارات مهنية مثمرة.', networkingDescription: 'منطقة احترافية للقاءات الثنائية والتواصل بين الشركات المشاركة والشركات الزائرة.', events: 'الفعاليات المصاحبة', eventsTitle: 'فرص أكثر للقاء والإطلاق والتواصل.', join: 'انضم إلى البرنامج المهني في إيتكس.', contact: 'تواصل مع بلانيت ميديا هب' },
  contactPage: { eyebrow: 'تواصل مع المنظم', title: 'كل رحلة رائعة تبدأ بمحادثة.', description: 'سواء كنت ترغب في العرض أو الشراكة أو استكشاف الحدث، يسعدنا التواصل معك.', when: 'الموعد', where: 'المكان', call: 'تفضل الاتصال؟', formEyebrow: 'لنبدأ الحوار', formTitle: 'أخبرنا كيف ترغب في المشاركة.', formCaption: 'شاركنا بعض التفاصيل وسيتواصل معك فريق إيتكس.', name: 'الاسم', company: 'الشركة', position: 'المنصب', phone: 'رقم الهاتف', email: 'البريد الإلكتروني للعمل', sector: 'القطاع', message: 'الرسالة', namePlaceholder: 'اكتب اسمك', companyPlaceholder: 'اسم شركتك', positionPlaceholder: 'منصبك', phonePlaceholder: '+٢٠ ١٠٠ ٠٠٠ ٠٠٠٠', emailPlaceholder: 'بريدك الإلكتروني', sectorPlaceholder: 'اختر قطاعك', messagePlaceholder: 'حدثنا عن استفسارك وأهدافك وخطط مشاركتك…', send: 'أرسل الاستفسار', sending: 'جارٍ الإرسال…', privacy: 'سنستخدم بياناتك للرد على هذا الاستفسار فقط.', success: 'شكرًا لك. وصلنا استفسارك وسيتواصل معك فريقنا قريبًا.', error: 'تعذر إرسال استفسارك. راجع البيانات وحاول مرة أخرى.', wait: 'يرجى الانتظار بضع دقائق قبل إرسال استفسار آخر.', formLabel: 'نموذج الاستفسار عن إيتكس' },
  footer: { headline: 'التقِ بالعالم.', emphasis: 'واصنع الروابط.', getInTouch: 'تواصل معنا' },
  data: {
    aboutEitex: {
      points: ['معرض تجاري يجمع الشركات والمؤسسات العاملة في القطاع.', 'مساحة للتواصل المباشر مع الجمهور وعرض الخدمات والبرامج السياحية.', 'برنامج مهني يضم ورش عمل ومحاضرات ولقاءات بين الشركات.'],
      vision: 'أن يصبح إيتكس منصة رائدة لقطاع السياحة والسفر، تعزز حضور مصر على خريطة المعارض والفعاليات السياحية.',
      mission: 'توفير بيئة احترافية تجمع الشركات والخبراء والعملاء، وتفتح فرصًا للتعاون والاستثمار وتبادل الخبرات.',
    },
    exhibitionModel: [
      { title: 'شركات', label: 'من شركة إلى شركة', description: 'لقاءات مهنية وبناء شراكات واتفاقيات تعاون وتبادل للخدمات والخبرات.' },
      { title: 'جمهور', label: 'من شركة إلى عميل', description: 'تواصل مباشر مع الجمهور وعرض البرامج السياحية والتعريف بالعروض وخدمات الحجز.' },
    ],
    networkingPoints: ['ابنِ علاقات عمل جديدة.', 'أبرم اتفاقيات تعاون وشراكات استراتيجية.', 'تواصل مع شركات السياحة والفنادق وشركات الطيران.', 'ادخل أسواقًا جديدة ووسّع نطاق أعمالك.'],
    organizerDescription: 'تتخصص بلانيت ميديا هب في تنظيم وإدارة المعارض والمؤتمرات والفعاليات، وتصنع تجارب احترافية تجمع بين الإبداع والتسويق وبناء العلاقات.',
    partnerStatusNote: 'تخضع مسميات الرعاية النهائية والتغطية الإعلامية للعقود والاتفاقيات المعتمدة.',
    participationBenefits: ['الوصول إلى شرائح جديدة من العملاء.', 'عرض الخدمات والبرامج مباشرة.', 'تعزيز حضور علامتك التجارية في السوق.', 'التواصل مع صناع القرار والشركاء المحتملين.', 'بناء علاقات عمل واتفاقيات جديدة.', 'الاستفادة من اللقاءات المهنية والأنشطة والحملة التسويقية.'],
    participationRates: [
      { area: '٢ م²', price: '١٥٬٠٠٠ ج.م' }, { area: '٤ م²', price: '٣٠٬٠٠٠ ج.م' }, { area: '٩ م²', price: '٦٠٬٠٠٠ ج.م' }, { area: '١٢ م²', price: '٨٠٬٠٠٠ ج.م' }, { area: '١٥ م²', price: '١٠٠٬٠٠٠ ج.م' },
    ],
    participationRatesNote: 'تشمل جميع الأسعار الفواصل والتجهيزات. وتُحدد تفاصيل التجهيز النهائية وفقًا للمساحة المختارة وشروط التعاقد.',
    proposedPartners: [{ role: 'الراعي الرسمي المقترح', name: 'مصر للطيران' }, { role: 'الراعي المصرفي المقترح', name: 'بنك قطر الوطني' }, { role: 'التغطية الإعلامية المقترحة', name: 'النهار والمحور' }],
    sideEvents: ['جلسات نقاشية مع خبراء القطاع', 'عروض تقديمية من الشركات المشاركة', 'إطلاق برامج وعروض سياحية جديدة', 'لقاءات مهنية للتواصل وبناء العلاقات', 'تكريم مؤسسات وشخصيات متميزة'],
    sponsorshipNote: 'تشمل باقات الرعاية مساحة العرض المذكورة والفواصل والتجهيزات.',
    sponsorshipPackages: [
      {
        name: 'الراعي الذهبي',
        price: '١٢٠٬٠٠٠ ج.م',
        description: 'جناح بمساحة مناسبة لتقديم عروضك السياحية والتواصل مع الزوار.',
        area: 'مساحة ٩ متر مربع',
        availability: '٣ رعاة',
      },
      {
        name: 'الراعي الفضي',
        price: '١٥٠٬٠٠٠ ج.م',
        description: 'مساحة أوسع لتقديم خدماتك والتحدث مع العملاء المحتملين.',
        area: 'مساحة ١٢ متر مربع',
        availability: 'راعيان فقط',
      },
      {
        name: 'الراعي الماسي',
        price: '٢٠٠٬٠٠٠ ج.م',
        description: 'جناح أكبر لتقديم عروض توضيحية لمنتجاتك والتواصل مع الشركاء المحتملين.',
        area: 'مساحة ١٥ متر مربع',
        availability: 'راعٍ واحد فقط',
      },
      {
        name: 'الراعي الرئيسي',
        price: '٣٠٠٬٠٠٠ ج.م',
        description: 'أكبر جناح ضمن باقات الرعاية، بمساحة تتيح لك تقديم مجموعة أوسع من خدماتك.',
        area: 'مساحة ١٨ متر مربع',
        availability: 'راعٍ واحد فقط',
      },
    ],
    targetAudience: ['مالكو ومديرو شركات السياحة والسفر', 'ممثلو الفنادق والمنتجعات وشركات الطيران', 'وكلاء السفر ومنظمو الرحلات', 'ممثلو النقابات والمؤسسات المهنية', 'المستثمرون وقادة الأعمال', 'الأفراد والعائلات المهتمون بالسفر والسياحة'],
    targetFigures: [{ value: '١٢٠', label: 'شركة عارضة' }, { value: '٣٬٠٠٠', label: 'شركة زائرة' }, { value: '١٠٬٠٠٠', label: 'عميل وزائر' }, { value: '٥٬٠٠٠', label: 'ممثل عن الشركات والنقابات' }],
    targetFiguresNote: 'هذه الأرقام أهداف تنظيمية للمعرض، وليست نتائج حضور أو مشاركة تحققت بالفعل.',
    targetSectors: ['شركات السياحة والسفر', 'الفنادق والمنتجعات', 'شركات الطيران', 'النقل السياحي', 'خدمات الحج والعمرة', 'السياحة العلاجية والاستشفائية', 'التكنولوجيا والحلول الرقمية', 'الخدمات الفندقية والضيافة'],
    whyEitex: ['جمع جميع أطراف قطاع السياحة والسفر في مكان واحد.', 'دعم التواصل المهني وفتح أسواق وفرص جديدة.', 'توفير مساحة متخصصة لعرض المنتجات والخدمات السياحية.', 'تعزيز التواصل المباشر بين الشركات والعملاء.', 'تبادل الخبرات ومناقشة مستقبل القطاع.'],
    workshopTopics: ['مستقبل السياحة المصرية والأسواق الواعدة', 'التسويق السياحي وصناعة المحتوى', 'التحول الرقمي وتكنولوجيا السفر', 'تطوير الخدمات الفندقية والضيافة', 'فرص الاستثمار وتحديات القطاع'],
  },
};

export type SiteLanguage = 'en' | 'ar';
export const siteCopy = { en, ar };
