'use client';

import { useEffect, useState } from 'react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Container } from '@/components/ui/Container';
import { useLanguage } from '@/contexts/LanguageContext';

export default function ContactPage() {
  const { language } = useLanguage();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) return null;

  return (
    <div>
      <section className='py-16 bg-white border-b border-gray-200'>
        <Container layout='default'>
          <div className='grid md:grid-cols-2 gap-8 items-center'>
            <div className='space-y-6'>
              <h2 className='text-2xl lg:text-3xl font-bold text-primary-900'>
                {language === 'ur' ? 'ہمسے رابطہ کریں' : 'Get in Touch'}
              </h2>

              <div>
                <h3 className='text-lg font-semibold text-primary-700 mb-3'>
                  {language === 'ur' ? 'کلینک کے اوقات' : 'Clinic Timings'}
                </h3>
                <p className='text-gray-700'>
                  {language === 'ur'
                    ? 'پیر سے جمعرات: 9:00 صبح - 12:30 دوپہر'
                    : 'Monday - Thursday: 9:00 AM - 12:30 PM'}
                </p>
                <p className='text-gray-700'>
                  {language === 'ur'
                    ? 'شام: 4:00 سے 7:30 بجے تک'
                    : 'Evening: 4:00 PM - 7:30 PM'}
                </p>
                <p className='text-gray-700'>
                  {language === 'ur' ? 'جمعہ: بند' : 'Friday: Closed'}
                </p>
                <p className='text-gray-700'>
                  {language === 'ur'
                    ? 'ہفتہ - اتوار: 9:00 صبح - 12:30 دوپہر, 4:00 - 7:30 بجے تک'
                    : 'Saturday - Sunday: 9:00 AM - 12:30 PM, 4:00 PM - 7:30 PM'}
                </p>
              </div>

              <div>
                <h3 className='text-lg font-semibold text-primary-700 mb-3'>
                  {language === 'ur' ? 'رابطہ نمبر' : 'Contact Numbers'}
                </h3>
                <div className='space-y-2'>
                  <a
                    href='tel:03006802800'
                    className='flex items-center gap-2 text-gray-700 hover:text-secondary-600 transition-colors'
                  >
                    <span className='text-xl'>📞</span> 0300 6802800
                  </a>
                  <a
                    href='tel:03316702700'
                    className='flex items-center gap-2 text-gray-700 hover:text-secondary-600 transition-colors'
                  >
                    <span className='text-xl'>📞</span> 0331 6702700
                  </a>
                </div>
              </div>
            </div>

            <div className='space-y-4'>
              <Card className='bg-secondary-50 border-secondary-200'>
                <CardHeader>
                  <CardTitle className='text-primary-700'>
                    {language === 'ur' ? 'فوری رابطہ' : 'Quick Contact'}
                  </CardTitle>
                </CardHeader>
                <CardContent className='space-y-3'>
                  <Button
                    asChild
                    className='w-full bg-green-500 hover:bg-green-600 text-white'
                  >
                    <a
                      href='https://wa.me/923006802800'
                      target='_blank'
                      rel='noopener noreferrer'
                    >
                      💬{' '}
                      {language === 'ur' ? 'ہمیں WhatsApp کریں' : 'WhatsApp Us'}
                    </a>
                  </Button>
                  <Button
                    asChild
                    variant='outline'
                    className='w-full border-primary-600 text-primary-600 hover:bg-primary-50'
                  >
                    <a href='tel:03006802800'>
                      📞 {language === 'ur' ? 'ابھی کال کریں' : 'Call Now'}
                    </a>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
