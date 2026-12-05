import { Sun, Moon } from 'lucide-react';
import { Theme } from '../hooks/useTheme';

interface ThemeToggleProps {
  theme: Theme;
  onToggle: () => void;
}

export function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      aria-pressed={isDark}
      className="nav-theme-toggle group inline-flex h-10 items-center gap-2 rounded-xl px-3 sm:px-3.5 transition-all duration-300"
      title={`Switch to ${isDark ? 'Light' : 'Dark'} Mode`}
    >
      <span className="relative flex h-5 w-5 items-center justify-center">
        {isDark ? (
          <Moon className="h-[17px] w-[17px] text-cyan-300 transition-transform duration-300 group-hover:-rotate-12" />
        ) : (
          <Sun className="h-[18px] w-[18px] text-amber-500 transition-transform duration-300 group-hover:rotate-45" />
        )}
      </span>
      <span className="text-[10px] sm:text-[11px] font-bold tracking-[0.12em] text-[var(--text-primary)]">
        {isDark ? 'DARK' : 'LIGHT'}
      </span>
      <span className={`nav-theme-indicator relative ml-0.5 h-[18px] w-8 rounded-full p-[3px] transition-colors duration-300 ${isDark ? 'is-dark' : 'is-light'}`}>
        <span className="block h-3 w-3 rounded-full bg-white shadow-md transition-transform duration-300 group-hover:scale-110" />
      </span>
    </button>
  );
}
