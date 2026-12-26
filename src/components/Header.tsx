import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { Language } from '../../shared/types.ts';
import type { Translations } from '../data/i18n.ts';
import { LogoMark } from './Logo.tsx';

export type PageId = 'home' | 'analyze' | 'results' | 'url' | 'safety' | 'about';

interface HeaderProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  hasResults: boolean;
  t: Translations;
}

const LANG_OPTIONS: Array<{ code: Language; label: string }> = [
  { code: 'en', label: 'EN' },
  { code: 'bn', label: 'বাংলা' },
  { code: 'ur', label: 'اردو' },
];

export function Header({
  activePage,
  onNavigate,
  language,
  onLanguageChange,
  hasResults,
  t,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: Array<{ id: PageId; label: string }> = [
    { id: 'home', label: t.nav.home },
    { id: 'analyze', label: t.nav.analyze },
    ...(hasResults ? [{ id: 'results' as PageId, label: t.nav.results }] : []),
    { id: 'url', label: t.nav.urlCheck },
    { id: 'safety', label: t.nav.safety },
    { id: 'about', label: t.nav.about },
  ];

  const handleNav = (id: PageId) => {
    onNavigate(id);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#1E2D4A]/80 bg-[#070B14]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6">
        {/* Zone 1: Single-line brand mark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="flex items-center gap-2.5 text-slate-100 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 rounded-md"
        >
          <LogoMark className="h-7 w-7 shrink-0" />
          <span className="font-display text-lg font-bold tracking-tight ltr-isolate">
            RedFlag <span className="text-red-500">AI</span>
          </span>
        </button>

        {/* Zone 2: Clean single-line text nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6"
        >
          {navItems.map((item) => {
            const active = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded ${
                  active ? 'text-white' : 'text-slate-400 hover:text-slate-100'
                }`}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[19px] h-[2px] bg-red-500"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Language switcher (primary control) + mobile menu toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <div
            role="group"
            aria-label={t.workspace.languageLabel}
            className="flex items-center rounded-lg border border-[#1E2D4A] bg-[#0B1120] p-0.5"
          >
            {LANG_OPTIONS.map((opt) => {
              const selected = language === opt.code;
              return (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => onLanguageChange(opt.code)}
                  aria-pressed={selected}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                    selected
                      ? 'bg-red-600 text-white'
                      : 'text-slate-400 hover:text-slate-100'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t.nav.menuClose : t.nav.menuOpen}
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#1E2D4A] bg-[#0B1120] text-slate-300 hover:text-white cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#1E2D4A] bg-[#0B1120] px-4 py-3 space-y-1"
        >
          {navItems.map((item) => {
            const active = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`flex w-full items-center rounded-lg px-3 py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-red-600/15 text-red-400'
                    : 'text-slate-300 hover:bg-[#152036] hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      )}
    </header>
  );
}
