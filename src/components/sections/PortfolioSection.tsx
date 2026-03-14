'use client';

import { useTranslation } from '@/lib/i18n/context';
import { useTranslations } from '@/lib/i18n/context';
import AnimatedSection from '@/components/AnimatedSection';
import BeforeAfterSlider from './portfolio/BeforeAfterSlider';

const portfolioImages = [
  {
    before: 'https://picsum.photos/seed/kitchen-before/800/600',
    after: 'https://picsum.photos/seed/kitchen-after/800/600',
  },
  {
    before: 'https://picsum.photos/seed/ext-before/800/600',
    after: 'https://picsum.photos/seed/ext-after/800/600',
  },
  {
    before: 'https://picsum.photos/seed/refurb-before/800/600',
    after: 'https://picsum.photos/seed/refurb-after/800/600',
  },
];

interface PortfolioProject {
  title: string;
  location: string;
}

export default function PortfolioSection() {
  const { t } = useTranslation();
  const projects = useTranslations<PortfolioProject[]>('portfolio.projects');
  const beforeLabel = t('portfolio.before');
  const afterLabel = t('portfolio.after');

  return (
    <section id="portfolio" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            {t('portfolio.title')}
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg">
            {t('portfolio.subtitle')}
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolioImages.map((imgs, i) => (
            <AnimatedSection key={i} delay={i * 0.1}>
              <BeforeAfterSlider
                beforeSrc={imgs.before}
                afterSrc={imgs.after}
                beforeLabel={beforeLabel}
                afterLabel={afterLabel}
                title={projects?.[i]?.title ?? ''}
                location={projects?.[i]?.location ?? ''}
              />
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
