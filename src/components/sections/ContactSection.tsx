'use client';

import { Phone, MapPin, MessageCircle } from 'lucide-react';
import { useTranslation } from '@/lib/i18n/context';
import AnimatedSection from '@/components/AnimatedSection';
import ContactForm from './contact/ContactForm';

export default function ContactSection() {
  const { t } = useTranslation();

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            {t('contact.title')}
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg">
            {t('contact.subtitle')}
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact info */}
          <AnimatedSection>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center shrink-0">
                  <MapPin size={22} className="text-amber-500" />
                </div>
                <div>
                  <p className="font-semibold text-slate-900 mb-1">Address</p>
                  <p className="text-slate-600">{t('contact.address')}</p>
                  <p className="text-slate-400 text-sm">Eircode: D15 XXXX</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center shrink-0">
                  <Phone size={22} className="text-amber-500" />
                </div>
                <div>
                  <p className="font-semibold text-slate-900 mb-1">Phone</p>
                  <a
                    href={`tel:${t('contact.phone').replace(/\s/g, '')}`}
                    className="text-slate-600 hover:text-amber-500 transition-colors"
                  >
                    {t('contact.phone')}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-green-50 flex items-center justify-center shrink-0">
                  <MessageCircle size={22} className="text-green-500" />
                </div>
                <div>
                  <p className="font-semibold text-slate-900 mb-1">WhatsApp</p>
                  <a
                    href="https://wa.me/353891234567"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-green-600 hover:text-green-700 font-medium transition-colors"
                  >
                    {t('contact.whatsapp')} →
                  </a>
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* Form */}
          <AnimatedSection delay={0.15}>
            <div className="bg-slate-50 rounded-2xl p-8">
              <ContactForm />
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
