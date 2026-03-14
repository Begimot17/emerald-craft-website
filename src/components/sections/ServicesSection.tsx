'use client';

import { Hammer, Building, Home, Wrench } from 'lucide-react';
import { useTranslation } from '@/lib/i18n/context';
import AnimatedSection from '@/components/AnimatedSection';

const serviceKeys = [
  { key: 'renovations', icon: Hammer },
  { key: 'extensions', icon: Building },
  { key: 'roofing', icon: Home },
  { key: 'carpentry', icon: Wrench },
] as const;

export default function ServicesSection() {
  const { t } = useTranslation();

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            {t('services.title')}
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg">
            {t('services.subtitle')}
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {serviceKeys.map(({ key, icon: Icon }, i) => (
            <AnimatedSection key={key} delay={i * 0.1}>
              <div className="group p-8 rounded-2xl border border-slate-200 hover:border-amber-400 hover:shadow-lg transition-all duration-300 cursor-default">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-amber-50 group-hover:bg-amber-100 transition-colors mb-5">
                  <Icon size={28} className="text-amber-500" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  {t(`services.${key}.title`)}
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  {t(`services.${key}.desc`)}
                </p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
