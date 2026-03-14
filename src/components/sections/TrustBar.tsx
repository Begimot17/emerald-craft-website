'use client';

import { Zap, Building2, Shield } from 'lucide-react';
import { useTranslation } from '@/lib/i18n/context';

export default function TrustBar() {
  const { t } = useTranslation();

  const items = [
    { icon: Zap, key: 'electric' as const, color: 'text-yellow-400' },
    { icon: Building2, key: 'ciri' as const, color: 'text-emerald-400' },
    { icon: Shield, key: 'insurance' as const, color: 'text-blue-400' },
  ];

  return (
    <section className="bg-slate-800 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {items.map(({ icon: Icon, key, color }) => (
            <div key={key} className="flex items-center gap-4">
              <div className={`${color} shrink-0`}>
                <Icon size={32} />
              </div>
              <div>
                <p className="text-white font-semibold">{t(`trust.${key}.title`)}</p>
                <p className="text-slate-400 text-sm">{t(`trust.${key}.desc`)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
