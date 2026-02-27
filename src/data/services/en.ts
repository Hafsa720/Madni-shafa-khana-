import type {
  Service,
  ServicePageLabels,
  Testimonial,
  WhyChooseUs,
} from '@/types/service';

export const servicesEn: Service[] = [
  {
    id: 'womens-health',
    slug: 'womens-health-issues',
    icon: 'Leaf',
    title: "Women's Health Issues",
    description:
      'Reliable treatment for leucorrhea, irregular periods, hormonal weakness, and other gynecological concerns to restore health and improve physical balance.',
    popular: true,
  },
  {
    id: 'infertility',
    slug: 'infertility-treatment',
    icon: 'Sparkles',
    title: 'Infertility Treatment (Male & Female)',
    description:
      'Guidance and treatment for childlessness and reproductive weakness. By the grace of Allah, many cases have seen improvement and positive outcomes.',
    popular: true,
  },
  {
    id: 'heart-conditions',
    slug: 'heart-conditions-bypass-prevention',
    icon: 'Heart',
    title: 'Heart Conditions & Bypass Prevention',
    description:
      'For heart weakness, irregular heartbeat, and early signs of blockage, natural treatment methods are used to help improve the condition.',
    popular: true,
  },
  {
    id: 'kidney-disorders',
    slug: 'kidney-disorders',
    icon: 'Droplets',
    title: 'Kidney Disorders',
    description:
      'Treatment for kidney weakness, burning sensation, infections, and related issues. In some cases, improvement may help avoid dialysis.',
    popular: false,
  },
  {
    id: 'pain-management',
    slug: 'back-pain-disc-gap-knee-problems',
    icon: 'Zap',
    title: 'Back Pain, Disc Gap & Knee Problems',
    description:
      'Gradual improvement targeted for chronic back pain, spinal disc gaps, knee pain, and knee joint gaps through beneficial treatments and guidance.',
    popular: false,
  },
  {
    id: 'digestive-health',
    slug: 'stomach-liver-digestive-system',
    icon: 'Leaf',
    title: 'Stomach, Liver & Digestive System',
    description:
      'Treatment for acidity, indigestion, constipation, liver weakness, and other digestive issues to help restore physical strength.',
    popular: false,
  },
];

export const testimonialsEn: Testimonial[] = [
  {
    name: 'Amina Khan',
    service: "Women's Health Issues",
    rating: 5,
    comment:
      'Excellent and caring treatment from Madani Shifa Khana. My health issues were resolved with herbal remedies. Very professional and experienced lady practitioner.',
    date: '1 week ago',
  },
  {
    name: 'Fatima Malik',
    service: 'Infertility Treatment',
    rating: 5,
    comment:
      'By the grace of Allah, we are blessed with a child after treatment at Madani Shifa Khana. Highly recommended for anyone facing similar issues.',
    date: '2 weeks ago',
  },
  {
    name: 'Hassan Ali',
    service: 'Heart Conditions',
    rating: 5,
    comment:
      'Natural treatment for my heart condition has shown remarkable improvement. The herbal approach at Madani Shifa Khana is truly effective. Great support and guidance.',
    date: '3 weeks ago',
  },
];

export const whyChooseUsEn: WhyChooseUs[] = [
  {
    title: '23 Years Experience',
    description: 'Trusted family herbal treatment center',
    icon: 'CheckCircle',
  },
  {
    title: 'Experienced Practitioner',
    description: 'Qualified lady herbal specialist',
    icon: 'Heart',
  },
  {
    title: '100% Herbal Treatment',
    description: 'Natural and safe remedies',
    icon: 'Leaf',
  },
  {
    title: 'WhatsApp Support',
    description: 'Easy consultation via 0300 6802800',
    icon: 'Phone',
  },
];

export const serviceLabelsEn: ServicePageLabels = {
  pageTitle: 'Our Healing Services',
  pageSubtitle: 'Comprehensive Herbal Treatment Services',
  pageDescription:
    "At Madani Shifa Khana, we provide traditional medicine-based treatment for women's health, infertility, heart conditions, kidney disorders, pain management, and digestive issues. Expert care from our experienced lady herbal practitioner.",
  perService: '',
  mostPopular: 'Most Popular',
  bookNow: 'Consult Now',
  whyChooseTitle: 'Why Choose Madani Shifa Khana?',
  whyChooseDescription:
    'With 23 years of trusted service and an experienced lady herbal practitioner, we provide safe and effective traditional medicine treatment for your family.',
  testimonialsTitle: 'What Our Patients Say',
  testimonialsDescription:
    'Hear from satisfied patients who have experienced the healing power of our herbal treatments.',
  serviceAreasTitle: 'Treatment Areas',
  serviceAreasDescription:
    'We serve patients from all areas with online consultations, home visits, and clinic appointments. Traditional medicine-based treatment for various health conditions.',
  serviceAreasSubtext: 'Serving families with compassion and care',
  checkAvailability: 'Check Availability',
  contactUs: 'WhatsApp Us',
};
