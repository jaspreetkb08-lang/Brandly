import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../constants';
import { BrandlyEmblem } from './BrandMark';
import { PresetNavLink } from './PresetNavLink';

type NavbarProps = {
  onOpenAuth: (mode: 'signup' | 'login') => void;
};

export function Navbar({ onOpenAuth }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'border-b border-line/80 bg-obsidian/85 backdrop-blur-xl'
          : 'border-b border-transparent bg-obsidian/40 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 md:px-10">
        <a href="#top" className="flex items-center gap-2.5 text-alabaster">
          <BrandlyEmblem className="h-7 w-7" />
          <span
            className="font-display text-xl font-bold tracking-tight"
            data-editable
            data-preset-text="logo-wordmark"
          >
            Brandly
          </span>
        </a>

        <nav
          className="hidden items-center gap-1 rounded-full border border-line/80 bg-surface/80 px-2 py-1.5 backdrop-blur-md lg:flex"
          aria-label="Primary"
        >
          {NAV_LINKS.map((link) => (
            <PresetNavLink
              key={link.id}
              target={{ kind: 'section', id: link.id }}
              className="rounded-full px-3.5 py-1.5 text-xs font-medium tracking-wide text-stone transition-colors hover:bg-elevated hover:text-alabaster"
              data-editable
              data-preset-text={`nav-${link.id}`}
            >
              {link.label}
            </PresetNavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 sm:flex">
          <button
            type="button"
            onClick={() => onOpenAuth('login')}
            className="rounded-full border border-line bg-surface px-4 py-2 text-xs font-medium text-alabaster transition-colors hover:border-stone/60 hover:bg-elevated"
            data-editable
            data-preset-text="cta-log-in"
          >
            Log In
          </button>
          <button
            type="button"
            onClick={() => onOpenAuth('signup')}
            className="inline-flex items-center gap-1.5 rounded-full bg-volt px-4 py-2 text-xs font-semibold text-obsidian transition-transform hover:scale-[1.02] hover:bg-volt-dim active:scale-[0.98]"
            data-editable
            data-preset-text="cta-sign-up"
          >
            Start Project
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.25} aria-hidden />
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-alabaster lg:hidden"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-line bg-obsidian/95 px-5 py-6 backdrop-blur-xl lg:hidden">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <PresetNavLink
                key={link.id}
                target={{ kind: 'section', id: link.id }}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-4 py-3 text-base font-medium text-alabaster/90 transition-colors hover:bg-surface hover:text-volt"
              >
                {link.label}
              </PresetNavLink>
            ))}
          </div>
          <div className="mt-5 flex flex-col gap-2.5 border-t border-line pt-5 sm:hidden">
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenAuth('signup');
              }}
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-volt px-5 py-3 text-sm font-semibold text-obsidian"
            >
              Start Project
              <ArrowUpRight className="h-4 w-4" strokeWidth={2.25} aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenAuth('login');
              }}
              className="w-full rounded-full border border-line bg-surface px-5 py-3 text-sm font-medium text-alabaster"
            >
              Log In
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
