export const visitorTickets = [
  {
    id: 'student-services',
    tone: 'bronze',
    price: 850,
    en: {
      name: 'Student & Services Ticket',
      audience: 'For students and people working at service companies.',
      benefits: ['Exhibition admission', 'One day of workshops'],
    },
    ar: {
      name: 'تذكرة الطلاب والخدمات',
      audience: 'مخصصة للطلاب والعاملين في شركات الخدمات.',
      benefits: ['حضور المعرض', 'حضور ورش العمل لمدة يوم واحد'],
    },
  },
  {
    id: 'professional',
    tone: 'silver',
    price: 1500,
    en: {
      name: 'Professional Ticket',
      audience: 'For tourism professionals.',
      benefits: ['Exhibition admission', 'Workshop access', 'Participation in B2B meetings', 'Certificate of experience'],
    },
    ar: {
      name: 'تذكرة المحترفين',
      audience: 'مخصصة للعاملين في مجال السياحة.',
      benefits: ['حضور المعرض', 'حضور ورش العمل', 'المشاركة في لقاءات الأعمال B2B', 'الحصول على شهادة خبرة'],
    },
  },
  {
    id: 'vip-business',
    tone: 'gold',
    price: 3500,
    en: {
      name: 'VIP Business Ticket',
      audience: 'For tourism professionals and business owners.',
      benefits: ['Two days of exhibition admission', 'Workshop access', 'Access to VIP meetings', 'Opportunities to meet senior figures and decision-makers directly', 'Certificate of experience'],
    },
    ar: {
      name: 'تذكرة كبار الزوار للأعمال',
      audience: 'مخصصة للعاملين في مجال السياحة وأصحاب الشركات.',
      benefits: ['حضور المعرض لمدة يومين', 'حضور ورش العمل', 'حضور لقاءات كبار الزوار VIP', 'فرص للتواصل المباشر مع كبار الشخصيات وصناع القرار', 'الحصول على شهادة خبرة'],
    },
  },
] as const;
