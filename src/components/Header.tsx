import { useEffect, useState, type MouseEvent } from 'react';
import { ArrowUpRight, Download, Menu, Moon, Sun, X } from 'lucide-react';
import { RELEASE } from '../config/release';
import { type Theme } from '../hooks/useTheme';

const NAV_LINKS: { href: string; label: string; isRoute?: boolean }[] = [
  { href: '#overview', label: 'Overview' },
  { href: '#inside', label: 'Inside ES27' },
  { href: '/pricing', label: 'Pricing', isRoute: true },
  { href: '#install', label: 'Install' },
  { href: '#releases', label: 'Releases' },
];

interface HeaderProps {
  theme: Theme;
  onToggleTheme: () => void;
  onNavigateSection: (hash: string) => void;
  onNavigateRoute: (path: string) => void;
}

export function Header({ theme, onToggleTheme, onNavigateSection, onNavigateRoute }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const isDark = theme === 'dark';

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  function handleSectionClick(event: MouseEvent<HTMLAnchorElement>, hash: string) {
    event.preventDefault();
    setMenuOpen(false);
    onNavigateSection(hash);
  }

  function handleNavClick(
    event: MouseEvent<HTMLAnchorElement>,
    link: { href: string; isRoute?: boolean }
  ) {
    if (link.isRoute) {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
        return;
      }
      event.preventDefault();
      setMenuOpen(false);
      onNavigateRoute(link.href);
      return;
    }
    handleSectionClick(event, link.href);
  }

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-black/[0.06] bg-[#F4EFEA]/85 backdrop-blur-md transition-colors duration-200 dark:border-white/[0.08] dark:bg-[#0B0B0D]/85">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-6">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="/#overview"
            onClick={(e) => handleSectionClick(e, '#overview')}
            className="font-display text-xl font-bold tracking-tight text-[#060606] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#060606] dark:text-white dark:focus-visible:outline-white"
          >
            Eagle Studio
          </a>

          {/* Zone 2: 4 clean single-line text navigation links */}
          <nav
            className="hidden items-center gap-7 text-sm font-medium text-[#3D3D3D] md:flex dark:text-white/75"
            aria-label="Primary navigation"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.isRoute ? link.href : `/${link.href}`}
                onClick={(e) => handleNavClick(e, link)}
                className="whitespace-nowrap shrink-0 underline-offset-4 transition-colors duration-150 hover:text-[#060606] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#060606] dark:hover:text-white dark:focus-visible:outline-white"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Theme toggle + primary action */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
              title={isDark ? 'Light theme' : 'Dark theme'}
              className="hidden h-10 w-10 cursor-pointer items-center justify-center text-[#060606] transition-opacity duration-150 hover:opacity-65 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#060606] md:inline-flex dark:text-white dark:focus-visible:outline-white"
            >
              {isDark ? (
                <Sun className="h-[18px] w-[18px]" aria-hidden="true" />
              ) : (
                <Moon className="h-[18px] w-[18px]" aria-hidden="true" />
              )}
            </button>

            <a
              href={RELEASE.apkUrl}
              download={RELEASE.fileName}
              className="hidden min-h-[40px] items-center gap-2 rounded-full bg-[#060606] px-5 py-2 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#222222] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#060606] sm:inline-flex dark:bg-white dark:text-[#060606] dark:hover:bg-[#E8E4DF] dark:focus-visible:outline-white"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download APK</span>
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="mobile-fullscreen-nav"
              aria-label="Open navigation menu"
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-[#060606] transition-colors hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#060606] md:hidden dark:text-white dark:hover:bg-white/10 dark:focus-visible:outline-white"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen mobile navigation overlay rendered outside header to avoid backdrop-filter containing block */}
      {menuOpen && (
        <div
          id="mobile-fullscreen-nav"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-50 flex h-dvh w-full flex-col justify-between bg-[#F6F1EC] text-[#060606] md:hidden dark:bg-[#0B0B0D] dark:text-white"
        >
          {/* Top bar mirroring header height */}
          <div className="flex h-16 shrink-0 items-center justify-between border-b border-black/[0.06] px-6 dark:border-white/[0.08]">
            <a
              href="/#overview"
              onClick={(e) => handleSectionClick(e, '#overview')}
              className="font-display text-xl font-bold tracking-tight whitespace-nowrap"
            >
              Eagle Studio
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center text-[#060606] transition-opacity duration-150 hover:opacity-65 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#060606] dark:text-white dark:focus-visible:outline-white"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {/* Center full-height navigation links */}
          <nav
            className="flex flex-1 flex-col justify-center px-6 py-8"
            aria-label="Full screen mobile links"
          >
            <div className="divide-y divide-black/[0.08] border-y border-black/[0.08] dark:divide-white/[0.1] dark:border-white/[0.1]">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.isRoute ? link.href : `/${link.href}`}
                  onClick={(e) => handleNavClick(e, link)}
                  className="flex items-center justify-between py-5 transition-colors hover:text-[#FF0033] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#060606] dark:focus-visible:outline-white"
                >
                  <span className="font-display text-3xl font-bold tracking-tight">
                    {link.label}
                  </span>
                  <ArrowUpRight className="h-6 w-6 text-[#575757] dark:text-white/50" aria-hidden="true" />
                </a>
              ))}
            </div>

            {/* Theme toggle inside mobile menu */}
            <button
              type="button"
              onClick={onToggleTheme}
              className="mt-8 flex min-h-[52px] w-full cursor-pointer items-center justify-between rounded-2xl border border-black/[0.08] bg-white/70 px-5 text-sm font-medium text-[#060606] transition-colors hover:bg-white dark:border-white/[0.1] dark:bg-white/[0.05] dark:text-white dark:hover:bg-white/[0.09]"
            >
              <span>Appearance</span>
              <span className="inline-flex items-center gap-2 text-[#454545] dark:text-white/75">
                {isDark ? (
                  <>
                    <Moon className="h-4 w-4" aria-hidden="true" />
                    <span>Dark</span>
                  </>
                ) : (
                  <>
                    <Sun className="h-4 w-4" aria-hidden="true" />
                    <span>Light</span>
                  </>
                )}
              </span>
            </button>
          </nav>

          {/* Bottom pinned action */}
          <div className="shrink-0 border-t border-black/[0.06] px-6 py-6 dark:border-white/[0.08]">
            <a
              href={RELEASE.apkUrl}
              download={RELEASE.fileName}
              onClick={() => setMenuOpen(false)}
              className="inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-full bg-[#060606] px-6 py-3 text-base font-medium text-white transition-colors hover:bg-[#222222] dark:bg-white dark:text-[#060606] dark:hover:bg-[#E8E4DF]"
            >
              <Download className="h-5 w-5" aria-hidden="true" />
              <span>Download ES27. for Android</span>
            </a>
            <p className="mt-3 text-center text-xs text-[#575757] dark:text-white/55">
              v{RELEASE.version} · {RELEASE.platform}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
