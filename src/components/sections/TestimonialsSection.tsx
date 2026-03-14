'use client';

import { Star, MapPin } from 'lucide-react';
import { useTranslations } from '@/lib/i18n/context';
import { useTranslation } from '@/lib/i18n/context';
import AnimatedSection from '@/components/AnimatedSection';

interface TestimonialItem {
  name: string;
  location: string;
  text: string;
}

export default function TestimonialsSection() {
  const { t } = useTranslation();
  const items = useTranslations<TestimonialItem[]>('testimonials.items');

  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            {t('testimonials.title')}
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg">
            {t('testimonials.subtitle')}
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {items?.map((item, i) => (
            <AnimatedSection key={i} delay={i * 0.1}>
              <div className="bg-white rounded-2xl p-7 shadow-sm border border-slate-100 flex flex-col h-full">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} size={16} className="text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-slate-600 leading-relaxed flex-1 mb-5 italic">
                  &ldquo;{item.text}&rdquo;
                </p>
                <div>
                  <p className="font-semibold text-slate-900">{item.name}</p>
                  <div className="flex items-center gap-1 text-slate-500 text-sm mt-1">
                    <MapPin size={13} />
                    <span>{item.location}</span>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
