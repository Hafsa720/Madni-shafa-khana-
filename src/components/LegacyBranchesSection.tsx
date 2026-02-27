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

export default function LegacyBranchesSection() {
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
    <div className='space-y-12'>
      {/* Title Section */}
      <div className='text-center space-y-4 animate-fade-in'>
        <h2 className='text-4xl md:text-5xl font-bold text-slate-900'>
          {language === 'ur'
            ? '🌿 ہماری شاخیں'
            : '🌿 Our Legacy Healing Centers'}
        </h2>
        <p className='text-slate-600 text-lg max-w-2xl mx-auto font-medium'>
          {language === 'ur'
            ? 'درد سے نزدیک ہمدردانہ جڑی بوٹیوں کی دیکھ بھال'
            : 'Select a region to find practitioners following the Path'}
        </p>
      </div>

      {/* Filter Bar */}
      <div className='flex flex-wrap justify-center gap-4 animate-fade-in'>
        {['All', 'Bahawalpur', 'Sadiqabad'].map((location) => (
          <button
            key={location}
            onClick={() => setCurrentFilter(location)}
            className={`px-8 py-3 rounded-full border-2 font-bold uppercase tracking-wider transition-all transform ${
              currentFilter === location
                ? 'bg-slate-900 text-white border-slate-900 shadow-lg scale-105'
                : 'border-slate-300 text-slate-600 hover:border-slate-900 hover:text-slate-900 bg-white'
            }`}
          >
            {location}
          </button>
        ))}
      </div>

      {/* Branches Grid */}
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 animate-fade-in'>
        {filteredBranches.map((branch) => (
          <div
            key={branch.id}
            onClick={() => {
              setActiveBranchId(branch.id);
              setCurrentGenderFilter('All');
            }}
            className='group cursor-pointer'
          >
            <div className='bg-white border-2 border-slate-100 rounded-3xl p-10 text-center flex flex-col items-center shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 overflow-hidden relative'>
              {/* Top accent bar */}
              <div className='absolute top-0 left-0 w-full h-1 bg-slate-900 opacity-0 group-hover:opacity-100 transition-opacity'></div>

              {/* Practitioner Image */}
              <div className='w-56 h-56 mb-8 rounded-full overflow-hidden shadow-xl border-4 border-slate-100 group-hover:border-slate-200 transition-all relative'>
                <img
                  src={branch.practitioners[0].img}
                  alt={branch.name}
                  className='w-full h-full object-cover group-hover:scale-110 transition-transform duration-700'
                />
                <div className='absolute inset-0 bg-slate-900/5 group-hover:bg-transparent transition-colors'></div>
              </div>

              {/* Branch Info */}
              <h2 className='text-3xl font-black text-slate-900 mb-2 group-hover:text-slate-700 transition-colors leading-tight'>
                {branch.name}
              </h2>
              <p className='text-slate-600 font-bold text-lg mb-6 uppercase tracking-tight'>
                {branch.location}
              </p>

              {/* Heritage Badge */}
              <div className='flex items-center gap-2 px-4 py-2 bg-amber-50 rounded-full text-amber-700 text-xs font-black uppercase tracking-widest mb-8'>
                <span>✨</span>
                <span>{language === 'ur' ? 'روایتی شفا' : 'Legacy Care'}</span>
              </div>

              {/* CTA Button */}
              <button className='w-full py-4 bg-slate-900 text-white rounded-2xl font-bold uppercase tracking-wider group-hover:bg-amber-600 transition-all transform group-hover:shadow-lg text-sm'>
                {language === 'ur' ? 'تفصیلات دیکھیں' : 'View Details'}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {activeBranchId && (
        <div
          className='fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in'
          onClick={() => setActiveBranchId(null)}
        >
          <div
            className='bg-white rounded-3xl w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl'
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className='p-10 pb-6 border-b-2 border-slate-100 flex justify-between items-start sticky top-0 bg-white'>
              <div>
                <h2 className='text-4xl font-black text-slate-900 mb-2'>
                  {activeBranch?.name}
                </h2>
                <p className='text-slate-600 font-bold flex items-center'>
                  📍 {activeBranch?.location}, Pakistan
                </p>
              </div>
              <button
                onClick={() => setActiveBranchId(null)}
                className='p-3 hover:bg-red-50 hover:text-red-500 rounded-full transition-all transform hover:rotate-90'
              >
                <X className='w-7 h-7' />
              </button>
            </div>

            {/* Modal Content */}
            <div className='p-10'>
              <div className='flex items-center justify-between mb-8'>
                <h3 className='text-2xl font-black text-slate-900'>
                  {language === 'ur'
                    ? 'روایتی ماہرین'
                    : 'Successors of the Path'}
                </h3>
                <div className='flex bg-slate-100 p-1.5 rounded-xl shadow-inner gap-1'>
                  {['All', 'Male', 'Female'].map((gender) => (
                    <button
                      key={gender}
                      onClick={() => setCurrentGenderFilter(gender)}
                      className={`px-5 py-2 text-xs font-black rounded-lg uppercase tracking-wider transition-all ${
                        currentGenderFilter === gender
                          ? 'bg-slate-900 text-white'
                          : 'text-slate-700 hover:text-slate-900'
                      }`}
                    >
                      {gender}
                    </button>
                  ))}
                </div>
              </div>

              {/* Practitioners List */}
              <div className='space-y-6'>
                {activeBranch?.practitioners
                  .filter(
                    (p) =>
                      currentGenderFilter === 'All' ||
                      p.gender === currentGenderFilter,
                  )
                  .map((practitioner, index) => (
                    <div
                      key={index}
                      className='flex items-center p-6 bg-slate-50 rounded-2xl border-2 border-slate-100 hover:border-slate-300 hover:bg-white transition-all group'
                    >
                      {/* Practitioner Image */}
                      <div className='w-24 h-24 rounded-full overflow-hidden mr-6 border-4 border-white shadow-lg shrink-0 group-hover:scale-105 transition-transform'>
                        <img
                          src={practitioner.img}
                          alt={practitioner.name}
                          className='w-full h-full object-cover'
                        />
                      </div>

                      {/* Practitioner Info */}
                      <div className='flex-1'>
                        <div className='flex items-center justify-between gap-4 mb-1'>
                          <h4 className='font-black text-xl text-slate-900'>
                            {practitioner.name}
                          </h4>
                          <span
                            className={`px-3 py-1 text-xs font-black rounded-lg uppercase tracking-wider whitespace-nowrap ${
                              practitioner.gender === 'Female'
                                ? 'bg-pink-100 text-pink-700'
                                : 'bg-blue-100 text-blue-700'
                            }`}
                          >
                            {practitioner.gender}
                          </span>
                        </div>
                        <p className='text-slate-600 font-bold text-sm uppercase tracking-tight mb-3'>
                          {practitioner.title}
                        </p>

                        {/* Practitioner WhatsApp Button */}
                        {practitioner.whatsapp && (
                          <a
                            href={`https://wa.me/${(practitioner.whatsapp || '923001234567').replace(/^0/, '92')}`}
                            target='_blank'
                            rel='noopener noreferrer'
                            className='inline-flex items-center gap-2 px-5 py-2 bg-linear-to-r from-green-500 to-green-600 text-white rounded-lg font-bold hover:from-green-600 hover:to-green-700 transition-all text-xs uppercase tracking-wider'
                          >
                            💬 {practitioner.whatsapp}
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
              </div>
            </div>

            {/* Modal Footer - Branch WhatsApp */}
            {activeBranchId !== 'bwp-sirajia' && (
              <div className='p-10 pt-6 bg-slate-50 border-t-2 border-slate-100 sticky bottom-0'>
                <a
                  href={`https://wa.me/${(activeBranch?.whatsapp || '923001234567').replace(/^0/, '92')}`}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='w-full bg-linear-to-r from-slate-900 to-slate-800 text-white py-4 rounded-xl font-black hover:from-slate-800 hover:to-slate-700 transition-all flex items-center justify-center gap-3 uppercase tracking-wider text-sm shadow-lg'
                >
                  💬{' '}
                  {language === 'ur'
                    ? 'WhatsApp پر رابطہ کریں'
                    : 'Consult Branch via WhatsApp'}
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
