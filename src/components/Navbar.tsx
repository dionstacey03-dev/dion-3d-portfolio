import { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Code2 } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';
import { Theme } from '../hooks/useTheme';

interface NavbarProps {
  theme: Theme;
  onToggleTheme: () => void;
}

const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Journey', href: '#journey' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        setIsScrolled(window.scrollY > 24);
        const scrollPosition = window.scrollY + window.innerHeight * 0.34;
        for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
          const id = NAV_ITEMS[i].href.slice(1);
          const section = document.getElementById(id);
          if (section && section.offsetTop <= scrollPosition) {
            setActiveSection(id);
            break;
          }
        }
        ticking = false;
      });
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [mobileMenuOpen]);

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-3 sm:px-5 lg:px-8 pt-3 sm:pt-4">
      <nav
        aria-label="Main navigation"
        className={`nav-shell relative max-w-[1500px] mx-auto flex items-center justify-between gap-3 sm:gap-5 rounded-[22px] px-3 sm:px-5 lg:px-6 transition-all duration-500 ${isScrolled ? 'nav-shell-scrolled py-2' : 'py-2.5 sm:py-3'}`}
      >
        <a
          href="#home"
          onClick={closeMobileMenu}
          className="nav-brand group flex min-w-0 items-center gap-3"
          aria-label="Dion Stacey Sellar — Home"
        >
          <span className="nav-monogram relative flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-[14px] font-black text-[17px] tracking-tight">
            DS
            <span className="nav-monogram-glint" />
          </span>
          <span className="flex min-w-0 flex-col leading-none">
            <span className="truncate text-[13px] sm:text-[15px] font-extrabold tracking-[-0.045em] text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-cyan)]">
              DION STACEY SELLAR
            </span>
            <span className="mt-1.5 flex items-center gap-1.5 text-[9px] sm:text-[10px] font-mono font-semibold tracking-[0.17em] text-[var(--text-muted)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-emerald)] shadow-[0_0_9px_var(--accent-emerald)]" />
              SOFTWARE ENGINEER
            </span>
          </span>
        </a>

        <div className="hidden lg:flex items-center">
          <div className="nav-links flex items-center gap-1 rounded-full p-1.5">
            {NAV_ITEMS.map((item) => {
              const sectionId = item.href.slice(1);
              const isActive = activeSection === sectionId;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`nav-link relative rounded-full px-3.5 xl:px-4 py-2 text-[12px] xl:text-[13px] font-semibold tracking-[-0.01em] transition-all duration-300 ${isActive ? 'nav-link-active' : ''}`}
                >
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <div className="hidden xl:flex items-center gap-2 pr-2 text-[9px] font-mono font-semibold tracking-[0.16em] text-[var(--text-muted)]">
            <span className="h-1 w-1 rounded-full bg-[var(--accent-cyan)]" />
            DIGITAL PORTFOLIO
          </div>
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            className="nav-mobile-trigger lg:hidden flex h-10 w-10 items-center justify-center rounded-xl"
          >
            {mobileMenuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div
            id="mobile-navigation"
            className="nav-mobile-panel lg:hidden absolute inset-x-0 top-[calc(100%+10px)] rounded-2xl p-3"
          >
            <div className="grid grid-cols-2 gap-2">
              {NAV_ITEMS.map((item) => {
                const sectionId = item.href.slice(1);
                const isActive = activeSection === sectionId;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={closeMobileMenu}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${isActive ? 'bg-[var(--accent-cyan)]/10 text-[var(--accent-cyan)]' : 'text-[var(--text-secondary)] hover:bg-[var(--glass-bg-hover)]'}`}
                  >
                    {item.label}
                    <Code2 size={14} className="opacity-40" />
                  </a>
                );
              })}
            </div>
            <a href="#contact" onClick={closeMobileMenu} className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[var(--accent-cyan)] to-[var(--accent-violet)] px-4 py-3 text-sm font-bold text-white">
              Let's connect <ArrowUpRight size={16} />
            </a>
          </div>
        )}
      </nav>
    </header>
  );
}
