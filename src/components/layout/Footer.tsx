'use client';

import { Facebook, Instagram, MessageCircle, MapPin } from 'lucide-react';
import { useTranslation } from '@/lib/i18n/context';

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="bg-slate-900 text-slate-300 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-amber-400 font-bold text-xl">⬡</span>
              <span className="text-white font-bold text-lg">Emerald Craft</span>
            </div>
            <p className="text-sm text-slate-400">{t('footer.tagline')}</p>
          </div>

          {/* Address */}
          <div>
            <h3 className="text-white font-semibold mb-3">Location</h3>
            <div className="flex items-start gap-2 text-sm">
              <MapPin size={16} className="text-amber-400 mt-0.5 shrink-0" />
              <div>
                <p>{t('contact.address')}</p>
                <p className="text-slate-500 mt-1">Eircode: D15 XXXX</p>
              </div>
            </div>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-white font-semibold mb-3">Follow Us</h3>
            <div className="flex items-center gap-4">
              <a
                href="#"
                aria-label="Facebook"
                className="text-slate-400 hover:text-amber-400 transition-colors"
              >
                <Facebook size={22} />
              </a>
              <a
                href="#"
                aria-label="Instagram"
                className="text-slate-400 hover:text-amber-400 transition-colors"
              >
                <Instagram size={22} />
              </a>
              <a
                href="https://wa.me/353891234567"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="text-slate-400 hover:text-green-400 transition-colors"
              >
                <MessageCircle size={22} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-700 pt-6 text-center text-sm text-slate-500">
          {t('footer.copyright')}
        </div>
      </div>
    </footer>
  );
}
