'use client';

import React from 'react';

import LegalPage from '@/components/pages/LegalPage';
import { useLanguage } from '@/contexts/LanguageContext';

const CookieClientWrapper: React.FC = () => {
  const { language } = useLanguage();
  const isUrdu = language === 'ur';

  const title = isUrdu ? 'کوکی پالیسی' : 'Cookie Policy';
  const description = isUrdu
    ? 'یہ کوکی پالیسی بتاتی ہے کہ مدنی شفا خانہ ہماری ویب سائٹ پر کوکیز کیسے استعمال کرتی ہے۔'
    : 'Learn about how Madani Shifa Khana uses cookies and similar technologies to enhance your herbal wellness browsing experience.';
  const subtitle = isUrdu
    ? 'ہم آپ کے تجربے کو بہتر بنانے اور ذاتی نوعیت کی جڑی بوٹیوں کی خدمات فراہم کرنے کے لیے کوکیز استعمال کرتے ہیں۔'
    : 'We use cookies to improve your experience and provide personalized herbal wellness services.';

  return (
    <LegalPage
      documentType='cookie-policy'
      title={title}
      description={description}
      subtitle={subtitle}
    />
  );
};

export default CookieClientWrapper;
