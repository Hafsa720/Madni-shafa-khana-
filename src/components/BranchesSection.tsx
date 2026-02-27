'use client';

import { X } from 'lucide-react';
import { useState } from 'react';

import { useLanguage } from '@/contexts/LanguageContext';

const branchData = [
  {
    id: 'bwp-bilal',
    name: 'Bilal Dawakhana',
    location: 'Bahawalpur',
    whatsapp: '923236516766',
    practitioners: [
      {
        name: 'Mrs. Amjad',
        title: 'Herbal Consultant',
        gender: 'Female',
        img: '/images/mrs.amad.jpeg',
        whatsapp: undefined,
      },
    ],
  },
  {
    id: 'bwp-sirajia',
    name: 'Sirajia Dawakhana',
    location: 'Bahawalpur',
    whatsapp: '923336401755',
    practitioners: [
      {
        name: 'Hakeem Aziz-ur-rehman',
        title: 'Senior Herbalist',
        gender: 'Male',
        img: '/images/aziz.jpeg',
        whatsapp: '923216804230',
      },
      {
        name: 'Hakeem Attiq-ur-rehman',
        title: 'Senior Consultant',
        gender: 'Male',
        img: '/images/attiq.png',
        whatsapp: '923336401755',
      },
    ],
  },
  {
    id: 'sdk-madni',
    name: 'Madni Shifa Khana',
    location: 'Sadiqabad',
    whatsapp: '03006802800',
    practitioners: [
      {
        name: 'Mrs. Abdul Rehman',
        title: 'Herbal Specialist',
        gender: 'Female',
        img: '/images/abouts.png',
        whatsapp: undefined,
      },
    ],
  },
];

export default function BranchesSection() {
  const { language } = useLanguage();
  const [currentFilter, setCurrentFilter] = useState('All');
  const [activeBranchId, setActiveBranchId] = useState<string | null>(null);
  const [currentGenderFilter, setCurrentGenderFilter] = useState('All');

  const filteredBranches =
    currentFilter === 'All'
      ? branchData
      : branchData.filter((b) => b.location === currentFilter);
  const activeBranch = branchData.find((b) => b.id === activeBranchId);

  return (
    <div className='space-y-8'>
      {/* Heritage Heading */}
      <div className='text-center space-y-3 mb-12'>
        <div className='text-4xl'>🌿</div>
        <h2 className='text-4xl md:text-5xl font-black text-slate-900'>
          Heritage of Healing
        </h2>
        <div className='h-1.5 w-24 bg-amber-500 rounded-full mx-auto'></div>
        <p className='text-xl text-slate-600 italic font-serif'>
          "Upholding the sacred trust of Hikmat through generations."
        </p>
      </div>

      {/* Heritage Founder Section */}
      <section className='max-w-6xl mx-auto px-4 mb-20 relative z-10'>
        <div className='bg-green-800 rounded-3xl p-8 md:p-16 shadow-2xl overflow-hidden relative border border-green-700'>
          {/* Decorative leaf in background */}
          <div className='absolute -bottom-20 -right-20 text-white/5 text-[20rem] opacity-30 pointer-events-none'>
            🌿
          </div>

          <div className='flex flex-col lg:flex-row items-center gap-12 relative z-10'>
            {/* Photo & Badge Area */}
            <div className='relative shrink-0'>
              <div className='w-56 h-56 md:w-64 md:h-64 rounded-full border-8 border-white/20 overflow-hidden shadow-2xl ring-8 ring-green-900/50'>
                <img
                  src='/images/haeem.jpeg'
                  alt='Hakeem Irshad-ul-Haq'
                  className='w-full h-full object-cover'
                />
              </div>
              <div className='absolute -bottom-3 left-1/2 -translate-x-1/2 bg-amber-400 text-green-900 px-6 py-2 rounded-full font-black text-xs uppercase tracking-widest shadow-2xl border-2 border-white'>
                Eternal Path
              </div>
            </div>

            {/* Content Area */}
            <div className='flex-1 text-center lg:text-left'>
              {/* Title with gradient text */}
              <h3 className='text-5xl md:text-6xl mb-6 font-black tracking-tight'>
                <span className='bg-linear-to-r from-amber-300 via-amber-200 to-amber-400 bg-clip-text text-transparent'>
                  Hakeem Irshad-ul-Haq
                </span>
              </h3>

              {/* Badges */}
              <div className='flex flex-wrap justify-center lg:justify-start items-center gap-3 mb-8'>
                <span className='px-4 py-2 bg-green-800/60 backdrop-blur border border-green-500/30 rounded-full text-xs font-bold uppercase tracking-widest text-amber-200'>
                  The Founding Master
                </span>
                <span className='px-4 py-2 bg-green-800/60 backdrop-blur border border-green-500/30 rounded-full text-xs font-bold uppercase tracking-widest text-green-100 italic'>
                  Established Legacy
                </span>
              </div>

              {/* Quote */}
              <p className='text-green-100 text-lg md:text-xl italic mb-10 font-light leading-relaxed font-serif'>
                {language === 'ur'
                  ? '"قدرتی شفا روح کی خاموش دعا ہے صحت مند جسم کے لیے"'
                  : '"Natural healing is the silent prayer of the soul for a healthier body."'}
              </p>

              {/* Value Cards */}
              <div className='grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10'>
                <div className='p-4 bg-green-800/40 backdrop-blur border border-green-500/30 rounded-2xl text-center'>
                  <div className='text-amber-300 mb-2 text-3xl'>🧠</div>
                  <p className='text-[10px] uppercase font-bold text-green-200 tracking-wider'>
                    Wisdom
                  </p>
                  <p className='text-sm font-bold text-white mt-1'>
                    Unani Secrets
                  </p>
                </div>
                <div className='p-4 bg-green-800/40 backdrop-blur border border-green-500/30 rounded-2xl text-center'>
                  <div className='text-amber-300 mb-2 text-3xl'>⚗️</div>
                  <p className='text-[10px] uppercase font-bold text-green-200 tracking-wider'>
                    Purity
                  </p>
                  <p className='text-sm font-bold text-white mt-1'>
                    100% Organic
                  </p>
                </div>
                <div className='p-4 bg-green-800/40 backdrop-blur border border-green-500/30 rounded-2xl text-center'>
                  <div className='text-amber-300 mb-2 text-3xl'>❤️</div>
                  <p className='text-[10px] uppercase font-bold text-green-200 tracking-wider'>
                    Care
                  </p>
                  <p className='text-sm font-bold text-white mt-1'>
                    Patient First
                  </p>
                </div>
              </div>

              {/* CTA Button */}
              <button className='bg-linear-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-green-900 px-10 py-3 rounded-full font-black transition-all transform hover:scale-105 active:scale-95 flex items-center justify-center gap-3 shadow-2xl uppercase tracking-wider text-sm w-full sm:w-auto'>
                <span>📖</span> Explore the History & Path
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Branches Section Title */}
      <div className='text-center space-y-4 mt-12'>
        <h2 className='text-3xl font-bold text-primary-900'>
          🌿 {language === 'ur' ? 'ہماری شاخیں' : 'Our Branches'}
        </h2>
        <p className='text-primary-700 max-w-2xl mx-auto'>
          {language === 'ur'
            ? 'درد سے نزدیک ہمدردانہ جڑی بوٹیوں کی دیکھ بھال'
            : 'Compassionate Herbal Care, Closer to You'}
        </p>
      </div>

      <div className='flex flex-wrap justify-center gap-3'>
        {['All', 'Bahawalpur', 'Sadiqabad'].map((location) => (
          <button
            key={location}
            onClick={() => setCurrentFilter(location)}
            className={`px-8 py-2.5 rounded-full border font-semibold transition-all ${
              currentFilter === location
                ? 'bg-primary-600 text-white border-primary-600'
                : 'border-slate-300 text-slate-800 hover:border-primary-600 hover:text-primary-600'
            }`}
          >
            {location}
          </button>
        ))}
      </div>

      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10'>
        {filteredBranches.map((branch) => (
          <div
            key={branch.id}
            onClick={() => {
              setActiveBranchId(branch.id);
              setCurrentGenderFilter('All');
            }}
            className='bg-white border border-slate-200 rounded-2xl p-8 text-center flex flex-col items-center cursor-pointer transition-all hover:shadow-xl'
          >
            <div className='w-48 h-48 mb-6 rounded-full overflow-hidden shadow-inner border-4 border-slate-100'>
              <img
                src={branch.practitioners[0].img}
                alt={branch.name}
                className='w-full h-full object-cover'
              />
            </div>
            <h2 className='text-2xl font-bold text-slate-900 mb-1'>
              {branch.name}
            </h2>
            <p className='text-primary-600 font-medium text-lg'>
              {branch.location}
            </p>
            <div className='mt-6 px-4 py-2 bg-slate-50 rounded-full text-slate-500 text-sm font-semibold hover:bg-slate-100 transition-colors'>
              {language === 'ur' ? 'حکماء دیکھیں' : 'View Practitioners'} →
            </div>
          </div>
        ))}
      </div>

      {activeBranchId && (
        <div
          className='fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4'
          onClick={() => setActiveBranchId(null)}
        >
          <div
            className='bg-white rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-y-auto'
            onClick={(e) => e.stopPropagation()}
          >
            <div className='p-8 pb-4 border-b border-slate-100 flex justify-between items-start sticky top-0 bg-white'>
              <div>
                <h2 className='text-3xl font-bold text-slate-900'>
                  {activeBranch?.name}
                </h2>
                <p className='text-slate-500 font-medium flex items-center mt-1'>
                  📍 {activeBranch?.location}, Pakistan
                </p>
              </div>
              <button
                onClick={() => setActiveBranchId(null)}
                className='p-2 hover:bg-slate-100 rounded-full transition-colors'
              >
                <X className='w-6 h-6 text-slate-400' />
              </button>
            </div>

            <div className='p-8'>
              <div className='flex items-center justify-between mb-6'>
                <h3 className='text-lg font-bold text-slate-700'>
                  {language === 'ur'
                    ? 'دستیاب حکماء'
                    : 'Available Practitioners'}
                </h3>
                <div className='flex bg-slate-100 p-1 rounded-lg'>
                  {['All', 'Male', 'Female'].map((gender) => (
                    <button
                      key={gender}
                      onClick={() => setCurrentGenderFilter(gender)}
                      className={`px-4 py-1.5 text-sm font-bold rounded-md transition-all ${
                        currentGenderFilter === gender
                          ? 'bg-primary-600 text-white'
                          : 'text-slate-700 hover:text-primary-600'
                      }`}
                    >
                      {gender}
                    </button>
                  ))}
                </div>
              </div>

              <div className='grid grid-cols-1 gap-4'>
                {activeBranch?.practitioners
                  .filter(
                    (p) =>
                      currentGenderFilter === 'All' ||
                      p.gender === currentGenderFilter,
                  )
                  .map((practitioner, index) => (
                    <div
                      key={index}
                      className='flex flex-col p-5 bg-white rounded-2xl border border-slate-100 hover:border-green-200 hover:bg-green-50/30 transition-all group'
                    >
                      <div className='flex items-center mb-4'>
                        <div className='w-20 h-20 rounded-full overflow-hidden mr-4 border-4 border-slate-50 shadow-sm group-hover:border-white'>
                          <img
                            src={practitioner.img}
                            alt={practitioner.name}
                            className='w-full h-full object-cover'
                          />
                        </div>
                        <div className='flex-1'>
                          <div className='flex items-center justify-between gap-2'>
                            <h4 className='font-bold text-lg text-slate-800'>
                              {practitioner.name}
                            </h4>
                            <span
                              className={`px-3 py-1 text-[10px] uppercase tracking-wider font-extrabold rounded-full whitespace-nowrap ${practitioner.gender === 'Female' ? 'bg-pink-100 text-pink-700' : 'bg-green-100 text-green-700'}`}
                            >
                              {practitioner.gender}
                            </span>
                          </div>
                          <p className='text-slate-500 font-medium text-sm'>
                            {practitioner.title}
                          </p>
                        </div>
                      </div>
                      {practitioner.whatsapp && (
                        <a
                          href={`https://wa.me/${(practitioner.whatsapp || '923001234567').replace(/^0/, '92')}`}
                          target='_blank'
                          rel='noopener noreferrer'
                          className='w-full bg-linear-to-r from-green-500 to-green-600 text-white py-1.5 px-3 rounded-lg font-bold hover:from-green-600 hover:to-green-700 transition-all flex items-center justify-center gap-2 text-sm'
                        >
                          💬 {practitioner.whatsapp}
                        </a>
                      )}
                    </div>
                  ))}
              </div>
            </div>

            {activeBranch?.id !== 'bwp-sirajia' && (
              <div className='p-8 pt-4 bg-slate-50 flex gap-4 sticky bottom-0'>
                <a
                  href={`https://wa.me/${(activeBranch?.whatsapp || '923001234567').replace(/^0/, '92')}`}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='flex-1 bg-linear-to-r from-green-500 to-green-600 text-white py-1.5 px-3 rounded-lg font-bold hover:from-green-600 hover:to-green-700 transition-all flex items-center justify-center gap-2 text-sm'
                >
                  💬{' '}
                  {language === 'ur'
                    ? 'WhatsApp پر رابطہ کریں'
                    : 'Contact on WhatsApp'}
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
