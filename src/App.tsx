import { useEffect, useState } from 'react';
import { ArrowRight, Download } from 'lucide-react';
import { Header } from './components/Header';
import { InteractiveShowcase } from './components/InteractiveShowcase';
import { FeatureBento } from './components/FeatureBento';
import { DownloadHub } from './components/DownloadHub';
import { ReleasesAndFaq } from './components/ReleasesAndFaq';
import { Footer } from './components/Footer';
import { StorePage } from './pages/StorePage';
import { InstructionsPage } from './pages/InstructionsPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { AccountsSignInPage } from './pages/AccountsSignInPage';
import { PricingPage } from './pages/PricingPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { RELEASE } from './config/release';
import { useTheme } from './hooks/useTheme';

function normalizePath(pathname: string): string {
  const trimmed = pathname.replace(/\/+$/, '');
  return trimmed === '' ? '/' : trimmed.toLowerCase();
}

const ROUTE_TITLES: Record<string, string> = {
  '/': 'ES27. — Download Eagle Studio 2027 for Android',
  '/store': 'Store — Eagle Studio',
  '/pricing': 'Pricing — Eagle Studio',
  '/instructions': 'Instructions — Eagle Studio',
  '/privacy_policy': 'Privacy Policy — Eagle Studio',
  '/accounts_signin': 'Sign in — Eagle Studio',
};

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const [pathname, setPathname] = useState<string>(() =>
    typeof window === 'undefined' ? '/' : normalizePath(window.location.pathname)
  );

  useEffect(() => {
    function handlePopState() {
      setPathname(normalizePath(window.location.pathname));
    }

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    document.title = ROUTE_TITLES[pathname] ?? 'Page not found — Eagle Studio';
  }, [pathname]);

  function navigateHomeSection(hash: string) {
    if (pathname !== '/') {
      window.history.pushState({}, '', `/${hash}`);
      setPathname('/');
      window.setTimeout(() => {
        const targetId = hash.replace('#', '');
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 40);
      return;
    }

    const targetId = hash.replace('#', '');
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }

  function navigateRoute(path: string) {
    const normalized = normalizePath(path);
    if (normalized !== pathname) {
      window.history.pushState({}, '', normalized);
      setPathname(normalized);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderMainContent() {
    switch (pathname) {
      case '/store':
        return <StorePage />;
      case '/pricing':
        return <PricingPage />;
      case '/instructions':
        return <InstructionsPage />;
      case '/privacy_policy':
        return <PrivacyPolicyPage />;
      case '/accounts_signin':
        return <AccountsSignInPage />;
      case '/':
        return (
          <>
            {/* Hero: flowing YouTube-inspired peach/mist atmospheric canvas */}
            <section
              id="overview"
              className="yt-hero-canvas relative overflow-hidden border-b border-black/[0.06] transition-colors duration-200 dark:border-white/[0.08]"
            >
              {/* Sweeping diagonal horizon arc inspired by the reference color palette */}
              <svg
                viewBox="0 0 1440 720"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 h-full w-full dark:hidden"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="ytPeachCurveLight" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#F5B386" stopOpacity="0.68" />
                    <stop offset="55%" stopColor="#F8CFB0" stopOpacity="0.46" />
                    <stop offset="100%" stopColor="#DCE6EE" stopOpacity="0.22" />
                  </linearGradient>
                </defs>
                <path
                  d="M0,490 C420,420 960,260 1440,80 L1440,720 L0,720 Z"
                  fill="url(#ytPeachCurveLight)"
                />
              </svg>

              <svg
                viewBox="0 0 1440 720"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 hidden h-full w-full dark:block"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="ytPeachCurveDark" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#F5A06C" stopOpacity="0.2" />
                    <stop offset="55%" stopColor="#E68B56" stopOpacity="0.11" />
                    <stop offset="100%" stopColor="#4F708D" stopOpacity="0.08" />
                  </linearGradient>
                </defs>
                <path
                  d="M0,490 C420,420 960,260 1440,80 L1440,720 L0,720 Z"
                  fill="url(#ytPeachCurveDark)"
                />
              </svg>

              <div className="relative z-10 mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-14 px-6 py-16 lg:grid-cols-12 lg:gap-10 lg:py-24">
                {/* Left column: Value proposition & primary CTA */}
                <div className="lg:col-span-6">
                  <p className="text-sm font-medium text-[#3D3D3D] dark:text-white/70">
                    {RELEASE.fullName}
                  </p>

                  <h1 className="mt-5 font-display text-[clamp(2.5rem,4.8vw,4.15rem)] font-bold leading-[1.06] tracking-tight text-[#060606] dark:text-white">
                    Code, run, and ship from your phone.
                  </h1>

                  <p className="mt-6 max-w-xl text-base leading-relaxed text-[#2C2C2C] sm:text-lg dark:text-white/75">
                    ES27. brings a multi-tab JSX editor, built-in terminal shell, starter templates,
                    and local LAN preview together in one focused Android app.
                  </p>

                  <div className="mt-9 flex flex-wrap items-center gap-4">
                    <a
                      href={RELEASE.apkUrl}
                      download={RELEASE.fileName}
                      className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-full bg-[#060606] px-8 py-3 text-base font-medium text-white transition-colors duration-150 hover:bg-[#222222] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#060606] whitespace-nowrap shrink-0 dark:bg-white dark:text-[#060606] dark:hover:bg-[#E8E4DF] dark:focus-visible:outline-white"
                    >
                      <Download className="h-5 w-5" aria-hidden="true" />
                      <span>Download for Android</span>
                    </a>

                    <a
                      href="#install"
                      className="inline-flex min-h-[44px] items-center gap-1.5 px-2 text-sm font-medium text-[#060606] underline-offset-4 transition-colors hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#060606] whitespace-nowrap shrink-0 dark:text-white dark:focus-visible:outline-white"
                    >
                      <span>Install guide</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-[#3F3A36] dark:text-white/65">
                    <span className="font-mono text-[13px] tabular-nums">v{RELEASE.version}</span>
                    <span aria-hidden="true">·</span>
                    <span>{RELEASE.platform}</span>
                    <span aria-hidden="true">·</span>
                    <span>Direct APK</span>
                    <span aria-hidden="true">·</span>
                    <span>Free</span>
                  </div>
                </div>

                {/* Right column: Interactive real app screen showcase */}
                <div className="lg:col-span-6">
                  <InteractiveShowcase />
                </div>
              </div>
            </section>

            <FeatureBento />
            <DownloadHub />
            <ReleasesAndFaq />
          </>
        );
      default:
        return (
          <NotFoundPage
            attemptedPath={pathname}
            onNavigateRoute={navigateRoute}
          />
        );
    }
  }

  return (
    <div className="min-h-screen bg-[#F6F1EC] text-[#0F0F0F] transition-colors duration-200 dark:bg-[#0B0B0D] dark:text-[#F4F2EF]">
      <Header
        theme={theme}
        onToggleTheme={toggleTheme}
        onNavigateSection={navigateHomeSection}
        onNavigateRoute={navigateRoute}
      />

      <main>{renderMainContent()}</main>

      <Footer
        onNavigateSection={navigateHomeSection}
        onNavigateRoute={navigateRoute}
      />
    </div>
  );
}
