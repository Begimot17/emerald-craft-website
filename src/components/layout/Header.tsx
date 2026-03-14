'use client';

import { useState, useEffect } from 'react';
import { Hammer, Menu, X } from 'lucide-react';
import { useTranslation } from '@/lib/i18n/context';
import type { Locale } from '@/lib/i18n/types';

const LOCALES: Locale[] = ['en', 'ga', 'ru'];

export default function Header() {
  const { t, locale, setLocale } = useTranslation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { href: '#services', label: t('nav.services') },
    { href: '#portfolio', label: t('nav.portfolio') },
    { href: '#contact', label: t('nav.contact') },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-slate-900/95 backdrop-blur-sm shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2.5 shrink-0">
            <div className="w-9 h-9 bg-amber-500 rounded-lg flex items-center justify-center">
              <Hammer size={20} className="text-white" />
            </div>
            <span className="text-white font-bold text-lg leading-none">
              Emerald<br />
              <span className="text-amber-400 font-normal text-sm">Craft</span>
            </span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-slate-300 hover:text-white font-medium transition-colors text-sm"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right: locale switcher + CTA */}
          <div className="hidden md:flex items-center gap-3">
            <div className="flex items-center gap-1 bg-white/10 rounded-lg p-1">
              {LOCALES.map((loc) => (
                <button
                  key={loc}
                  onClick={() => setLocale(loc)}
                  className={`px-2.5 py-1 rounded text-xs font-semibold uppercase transition-colors ${
                    locale === loc
                      ? 'bg-amber-500 text-white'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {loc}
                </button>
              ))}
            </div>
            <a
              href="#contact"
              className="bg-amber-500 hover:bg-amber-400 text-white font-semibold text-sm px-4 py-2 rounded-lg transition-colors"
            >
              {t('hero.cta')}
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden text-white p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-slate-900 border-t border-slate-700 px-4 py-4">
          <nav className="flex flex-col gap-3 mb-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-slate-300 hover:text-white font-medium py-2 border-b border-slate-700 text-sm"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2 mb-4">
            <span className="text-slate-400 text-xs">Language:</span>
            {LOCALES.map((loc) => (
              <button
                key={loc}
                onClick={() => setLocale(loc)}
                className={`px-2.5 py-1 rounded text-xs font-semibold uppercase transition-colors ${
                  locale === loc
                    ? 'bg-amber-500 text-white'
                    : 'bg-white/10 text-slate-300'
                }`}
              >
                {loc}
              </button>
            ))}
          </div>
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="block w-full text-center bg-amber-500 hover:bg-amber-400 text-white font-semibold text-sm px-4 py-3 rounded-lg transition-colors"
          >
            {t('hero.cta')}
          </a>
        </div>
      )}
    </header>
  );
}
