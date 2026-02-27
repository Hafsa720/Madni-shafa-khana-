'use client';

import { Award, CheckCircle, Heart, Target, Users } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';

import BranchesSection from '@/components/BranchesSection';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import aboutContentEn from '@/content/common/en/about.json';
import aboutContentUr from '@/content/common/ur/about.json';
import { useLanguage } from '@/contexts/LanguageContext';

const valueIcons = [Target, Heart, Award, Users];

export default function AboutPage() {
  const { language } = useLanguage();
  const [content, setContent] = useState(aboutContentEn);

  useEffect(() => {
    setContent(language === 'ur' ? aboutContentUr : aboutContentEn);
  }, [language]);

  return (
    <div className='container mx-auto px-4 py-8'>
      <div className='space-y-16'>
        <div className='text-center space-y-6'>
          <Badge
            variant='outline'
            className='w-fit mx-auto border-primary-500 text-primary-500'
          >
            {content.hero.badge}
          </Badge>
          <h1 className='text-3xl lg:text-5xl font-bold text-balance text-primary-900'>
            {content.hero.title}{' '}
            <span className='text-primary-500'>
              {content.hero.titleHighlight}
            </span>
          </h1>
          <p className='text-lg text-primary-700 text-pretty max-w-3xl mx-auto'>
            {content.hero.description}
          </p>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
          {content.stats.map((stat, index) => (
            <Card
              key={index}
              className='border-primary-200 hover:border-primary-300 transition-colors'
            >
              <CardContent className='pt-8 pb-8 text-center space-y-4'>
                <div className='text-3xl lg:text-4xl font-bold text-primary-600'>
                  {stat.value}
                </div>
                <div className='text-sm text-primary-700'>{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className='grid lg:grid-cols-2 gap-12 items-center'>
          <div className='space-y-6'>
            <h2 className='text-3xl font-bold text-primary-900'>
              {content.story.title}
            </h2>
            <div className='space-y-4'>
              {content.story.paragraphs.map((p, i) => (
                <p key={i} className='text-primary-700'>
                  {p}
                </p>
              ))}
            </div>
            <div className='space-y-3'>
              {content.story.features.map((f, i) => (
                <div key={i} className='flex items-center gap-2'>
                  <CheckCircle className='h-5 w-5 text-secondary-500' />
                  <span className='text-primary-700'>{f}</span>
                </div>
              ))}
            </div>
          </div>
          <div className='relative'>
            <Image
              src='/images/abouts.png'
              alt='About'
              width={800}
              height={600}
              className='rounded-2xl shadow-xl object-cover w-full h-auto'
            />
          </div>
        </div>

        <div className='space-y-8'>
          <div className='text-center space-y-4'>
            <h2 className='text-3xl font-bold text-primary-900'>
              {content.values.title}
            </h2>
            <p className='text-primary-700 max-w-2xl mx-auto'>
              {content.values.description}
            </p>
          </div>
          <div className='grid md:grid-cols-2 lg:grid-cols-4 gap-6'>
            {content.values.items.map((value, index) => {
              const IconComponent = valueIcons[index] || Target;
              return (
                <Card
                  key={index}
                  className='text-center hover:shadow-xl transition-all duration-300 border-primary-200 hover:border-primary-300'
                >
                  <CardContent className='pt-6 space-y-4'>
                    <div className='w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mx-auto'>
                      <IconComponent className='h-6 w-6 text-primary-500' />
                    </div>
                    <h3 className='font-semibold text-lg text-primary-900'>
                      {value.title}
                    </h3>
                    <p className='text-sm text-primary-700'>
                      {value.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        <BranchesSection />

        <section className='py-20 bg-green-900 text-white rounded-2xl'>
          <div className='text-center space-y-6 px-8 lg:px-12'>
            <h2 className='text-3xl lg:text-4xl font-bold text-balance bg-linear-to-r from-secondary-500 to-secondary-600 bg-clip-text text-transparent'>
              {content.cta.title}
            </h2>
            <p className='text-xl text-green-100 text-pretty max-w-2xl mx-auto'>
              {content.cta.description}
            </p>
            <div className='flex flex-col sm:flex-row gap-4 justify-center pt-4'>
              <Button
                asChild
                size='lg'
                className='text-lg px-8 bg-linear-to-r from-secondary-500 to-secondary-600 hover:from-secondary-600 hover:to-secondary-700 text-white'
              >
                <Link href='/contact'>{content.cta.buttons.primary}</Link>
              </Button>
              <Button
                asChild
                size='lg'
                className='text-lg px-8 bg-linear-to-r from-green-700/50 to-green-800/50 hover:from-green-700 hover:to-green-800 text-white border border-green-600'
              >
                <Link href='/contact'>{content.cta.buttons.secondary}</Link>
              </Button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
