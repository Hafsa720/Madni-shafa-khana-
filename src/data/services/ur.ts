import type {
  Service,
  ServicePageLabels,
  Testimonial,
  WhyChooseUs,
} from '@/types/service';

export const servicesUr: Service[] = [
  {
    id: 'womens-health',
    slug: 'womens-health-issues',
    icon: 'Leaf',
    title: 'خواتین کی صحت کے مسائل',
    description:
      'سفیدی، بے ترتیب حیض، ہارمونی کمزوری اور دیگر نسائی مسائل کا قابل اعتماد علاج صحت بحال کرنے کے لیے۔',
    popular: true,
  },
  {
    id: 'infertility',
    slug: 'infertility-treatment',
    icon: 'Sparkles',
    title: 'بانجھ پن کا علاج (مرد اور عورت)',
    description:
      'بے اولادی اور تولید میں کمزوری کے لیے رہنمائی اور علاج۔ الحمد لله بہت سے معاملات میں بہتری دیکھی گئی ہے۔',
    popular: true,
  },
  {
    id: 'heart-conditions',
    slug: 'heart-conditions-bypass-prevention',
    icon: 'Heart',
    title: 'دل کی بیماری اور بائی پاس سے بچاؤ',
    description:
      'دل کی کمزوری، بے ترتیب دھڑکن اور رکاوٹ کے علامات میں قدرتی علاج کا استعمال۔',
    popular: false,
  },
  {
    id: 'kidney-disorders',
    slug: 'kidney-disorders',
    icon: 'Droplets',
    title: 'گردوں کی بیماری',
    description:
      'گردوں کی کمزوری، جلن، انفیکشن اور متعلقہ مسائل کا علاج۔ بعض صورتوں میں ڈائلسز سے بچا جا سکتا ہے۔',
    popular: false,
  },
  {
    id: 'pain-management',
    slug: 'back-pain-disc-gap-knee-problems',
    icon: 'Zap',
    title: 'پیٹھ کا درد، ڈسک گیپ اور گھٹنے کے مسائل',
    description:
      'مزمن پیٹھ کے درد، ریڑھ کی ہڈی کی خالی جگہ، گھٹنے کے درد میں بتدریج بہتری کے لیے مفید علاج۔',
    popular: false,
  },
  {
    id: 'digestive-health',
    slug: 'stomach-liver-digestive-system',
    icon: 'Leaf',
    title: 'معدہ، جگر اور ہاضمہ',
    description:
      'تیزابیت، نہ ہضم، قبض، جگر کی کمزوری اور ہاضمے کے دیگر مسائل کا علاج۔',
    popular: false,
  },
];

export const testimonialsUr: Testimonial[] = [
  {
    name: 'امینہ خان',
    service: 'خواتین کی صحت کے مسائل',
    rating: 5,
    comment:
      'مدنی شفا خانہ سے بہترین اور محبت بخش علاج۔ میری صحت کے مسائل ہرbal علاج سے حل ہو گئے۔ بہت پیشہ ور اور تجربہ کار خاتون پریکٹیشنر۔',
    date: '1 ہفتہ پہلے',
  },
  {
    name: 'فاطمہ ملک',
    service: 'بانجھ پن کا علاج',
    rating: 5,
    comment:
      'الحمد لله، مدنی شفا خانہ میں علاج کے بعد ہمیں بیٹا ہوا۔ اسی طرح کے مسائل کے لیے بہت زیادہ تجویز کردہ۔',
    date: '2 ہفتے پہلے',
  },
  {
    name: 'حسن علی',
    service: 'دل کی بیماری',
    rating: 5,
    comment:
      'میری دل کی بیماری کے لیے قدرتی علاج نے بہت اچھے نتائج دیے ہیں۔ مدنی شفا خانہ میں ہرbal طریقہ واقعی موثر ہے۔ بہترین سپورٹ اور رہنمائی۔',
    date: '3 ہفتے پہلے',
  },
];

export const whyChooseUsUr: WhyChooseUs[] = [
  {
    title: '23 سال کا تجربہ',
    description: 'قابل اعتماد خاندانی ہرbal علاج کا مرکز',
    icon: 'CheckCircle',
  },
  {
    title: 'تجربہ کار پریکٹیشنر',
    description: 'قابل ہرbal ماہر خاتون',
    icon: 'Heart',
  },
  {
    title: '100% ہرbal علاج',
    description: 'قدرتی اور محفوظ علاج',
    icon: 'Leaf',
  },
  {
    title: 'واٹس ایپ سپورٹ',
    description: '0300 6802800 پر آسان مشاورت',
    icon: 'Phone',
  },
];

export const serviceLabelsUr: ServicePageLabels = {
  pageTitle: 'ہماری شفا کی خدمات',
  pageSubtitle: 'جامع ہرbal علاج کی خدمات',
  pageDescription:
    'مدنی شفا خانہ میں ہم خواتین کی صحت، بانجھ پن، دل کی بیماری، گردوں کی خرابی، درد کی تدبیر اور ہاضمے کے مسائل کے لیے روایتی طب پر مبنی علاج فراہم کرتے ہیں۔ ہماری تجربہ کار خاتون ہرbal پریکٹیشنر سے ماہرانہ دیکھ بھال۔',
  perService: '',
  mostPopular: 'سب سے مقبول',
  bookNow: 'اب مشاورت کریں',
  whyChooseTitle: 'مدنی شفا خانہ کیوں منتخب کریں؟',
  whyChooseDescription:
    '23 سال کی قابل اعتماد خدمات اور ایک تجربہ کار خاتون ہرbal پریکٹیشنر کے ساتھ، ہم آپ کے خاندان کے لیے محفوظ اور موثر روایتی طب علاج فراہم کرتے ہیں۔',
  testimonialsTitle: 'ہمارے مریضوں کا کہنا ہے',
  testimonialsDescription:
    'ان مریضوں سے سنیں جنہوں نے ہماری ہرbal علاج کے شفا بخش طریقے کو محسوس کیا ہے۔',
  serviceAreasTitle: 'علاج کے شعبے',
  serviceAreasDescription:
    'ہم تمام علاقوں سے مریضوں کو آن لائن مشاورت، گھر کی دوری اور کلینک کی ملاقاتوں کے ساتھ خدمات فراہم کرتے ہیں۔ روایتی طب پر مبنی مختلف صحت کی حالتوں کا علاج۔',
  serviceAreasSubtext: 'ہمدردی اور دیکھ بھال کے ساتھ خاندار کی خدمت',
  checkAvailability: 'دستیابی چیک کریں',
  contactUs: 'واٹس ایپ کریں',
};
