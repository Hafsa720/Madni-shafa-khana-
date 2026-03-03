'use client';

import {
  ArrowRight,
  CheckCircle,
  Clock,
  Droplets,
  Filter,
  Heart,
  Leaf,
  MapPin,
  Phone,
  Shield,
  Sparkles,
  Sun,
  TrendingUp,
  Wrench,
  Zap,
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Container } from '@/components/ui/Container';
import homeContentEn from '@/content/home/en/content.json';
import homeContentUr from '@/content/home/ur/content.json';
import { useLanguage } from '@/contexts/LanguageContext';

const iconMap: Record<string, any> = {
  Wrench,
  Shield,
  Droplets,
  CheckCircle,
  Clock,
  Phone,
  Heart,
  Leaf,
  Sparkles,
  Zap,
  Sun,
  Filter,
  ArrowRight,
  TrendingUp,
  MapPin,
};

const serviceIcons = [
  'Leaf', // Women's Health Issues
  'Sparkles', // Infertility Treatment (Male & Female)
  'CheckCircle', // Special Guidance for Male Child Conception
  'Heart', // Heart Conditions & Bypass Prevention
  'Shield', // Tumors, Stones & Lumps
  'Droplets', // Kidney Disorders
  'Zap', // Back Pain, Disc Gap & Knee Problems
  'TrendingUp', // PCOS & Ovulation Issues in Women
  'Sun', // Children's Health Issues
  'Leaf', // Stomach, Liver & Digestive System
  'Clock', // General Physical Weakness
];

export default function HomePage() {
  const { language } = useLanguage();
  const [content, setContent] = useState(homeContentEn);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    if (language === 'ur') {
      setContent(homeContentUr);
    } else {
      setContent(homeContentEn);
    }
  }, [language]);

  if (!isClient) return null;

  return (
    <div className='flex flex-col'>
      {/* Hero Section */}
      <section className='relative bg-linear-to-br from-primary-50 via-primary-100 to-secondary-50 py-20 lg:py-32'>
        <Container layout='default'>
          <div className='grid lg:grid-cols-2 gap-12 items-center'>
            <div className='space-y-8'>
              <div className='space-y-4'>
                <Badge
                  variant='secondary'
                  className='w-fit bg-secondary-500 text-white hover:bg-secondary-600'
                >
                  {content.hero.badge}
                </Badge>
                <h1 className='text-3xl lg:text-4xl font-bold text-balance leading-tight text-primary-900'>
                  {content.hero.title}{' '}
                  <span className='text-primary-500'>
                    {content.hero.titleHighlight}
                  </span>
                </h1>
                <p className='text-xl text-primary-700 text-pretty max-w-lg'>
                  {content.hero.description}
                </p>
              </div>
              <div className='flex flex-col sm:flex-row gap-4'>
                <Button
                  asChild
                  size='lg'
                  className='text-lg px-8 bg-secondary-600 hover:bg-secondary-700 text-white'
                >
                  <Link href='https://wa.me/923006802800' target='_blank'>
                    {content.hero.primaryButton}{' '}
                    <ArrowRight className='ml-2 h-5 w-5' />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant='outline'
                  size='lg'
                  className='text-lg px-8 border-primary-600 text-primary-600 hover:bg-primary-50'
                >
                  <Link href='tel:03006802800'>
                    {content.hero.secondaryButton}
                  </Link>
                </Button>
              </div>
              <div className='flex items-center gap-8 pt-4'>
                {content.hero.stats.map((stat, index) => (
                  <div key={index} className='text-center'>
                    <div className='text-2xl font-bold text-primary-600'>
                      {stat.value}
                    </div>
                    <div className='text-sm text-primary-600'>{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className='relative'>
              <style>{`
                @keyframes slideInFromRight {
                  from {
                    opacity: 0;
                    transform: translateX(100%);
                  }
                  to {
                    opacity: 1;
                    transform: translateX(0);
                  }
                }
                .slide-in-image {
                  animation: slideInFromRight 0.8s ease-out;
                }
              `}</style>
              <Image
                src='/images/homepic.png'
                alt='Premium water filtration system'
                width={800}
                height={600}
                className='rounded-2xl shadow-2xl slide-in-image'
              />
              <div className='absolute -bottom-6 -left-1 bg-white p-6 rounded-xl shadow-lg border border-primary-200'>
                <div className='flex items-center gap-3'>
                  <Image
                    src='/images/plant.png'
                    alt='Natural healing'
                    width={32}
                    height={32}
                    className='h-8 w-8 rounded-full object-cover'
                  />
                  <div>
                    <div className='font-semibold text-primary-900'>
                      23+ Years
                    </div>
                    <div className='text-sm text-primary-600'>
                      Of Excellence
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Services Section */}
      <section className='py-20'>
        <Container layout='default'>
          <div className='text-center space-y-4 mb-12'>
            <Badge
              variant='outline'
              className='w-fit mx-auto border-primary-500 text-primary-500'
            >
              {content.services.badge}
            </Badge>
            <h2 className='text-3xl lg:text-4xl font-bold text-balance text-primary-900'>
              {content.services.title}
            </h2>
            <p className='text-lg text-primary-700 text-pretty max-w-2xl mx-auto'>
              {content.services.description}
            </p>
          </div>
          <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-8'>
            {content.services.items.map((service, index) => {
              const iconName = serviceIcons[index] || 'Wrench';
              const ServiceIcon = iconMap[iconName] || Wrench;
              return (
                <Card
                  key={index}
                  interactive
                  className='text-center border-primary-200 hover:border-primary-300'
                >
                  <CardHeader>
                    <div className='mx-auto w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mb-4'>
                      <ServiceIcon className='h-8 w-8 text-primary-500' />
                    </div>
                    <CardTitle className='text-xl text-primary-900'>
                      {service.title}
                    </CardTitle>
                    <CardDescription className='text-base text-primary-700'>
                      {service.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className='space-y-4'>
                      {(service as any).price && (
                        <div className='text-lg font-semibold text-primary-600'>
                          {(service as any).price}
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
          <div className='flex justify-center mt-12'>
            <Button
              asChild
              size='lg'
              className='bg-linear-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 text-white px-8'
            >
              <Link href='/services'>View All Services</Link>
            </Button>
          </div>
        </Container>
      </section>

      {/* CTA Section */}
      <section className='py-20 bg-green-900 text-white'>
        <Container layout='narrow' className='text-center'>
          <div className='space-y-6'>
            <h2 className='text-3xl lg:text-4xl font-bold text-balance bg-linear-to-r from-secondary-500 to-secondary-600 bg-clip-text text-transparent'>
              {content.cta.title}
            </h2>
            <p className='text-xl text-green-100 text-pretty'>
              {content.cta.description}
            </p>
            <div className='flex flex-col sm:flex-row gap-4 justify-center pt-4'>
              <Button
                asChild
                size='lg'
                className='text-lg px-8 bg-linear-to-r from-secondary-500 to-secondary-600 hover:from-secondary-600 hover:to-secondary-700 text-white'
              >
                <Link href='/contact'>{content.cta.primaryButton}</Link>
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
