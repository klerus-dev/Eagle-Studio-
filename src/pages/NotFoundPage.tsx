import { ArrowLeft, Download } from 'lucide-react';
import { RELEASE } from '../config/release';

interface NotFoundPageProps {
  attemptedPath: string;
  onNavigateRoute: (path: string) => void;
}

export function NotFoundPage({ attemptedPath, onNavigateRoute }: NotFoundPageProps) {
  return (
    <section className="yt-hero-canvas relative flex min-h-[calc(100vh-4rem)] items-center justify-center overflow-hidden border-b border-black/[0.06] px-6 py-20 transition-colors duration-200 dark:border-white/[0.08]">
      {/* Sweeping diagonal horizon arc matching the home hero */}
      <svg
        viewBox="0 0 1440 720"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full dark:hidden"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="yt404CurveLight" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F5B386" stopOpacity="0.62" />
            <stop offset="55%" stopColor="#F8CFB0" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#DCE6EE" stopOpacity="0.2" />
          </linearGradient>
        </defs>
        <path
          d="M0,520 C420,440 980,280 1440,120 L1440,720 L0,720 Z"
          fill="url(#yt404CurveLight)"
        />
      </svg>

      <svg
        viewBox="0 0 1440 720"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 hidden h-full w-full dark:block"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="yt404CurveDark" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F5A06C" stopOpacity="0.18" />
            <stop offset="55%" stopColor="#E68B56" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#4F708D" stopOpacity="0.08" />
          </linearGradient>
        </defs>
        <path
          d="M0,520 C420,440 980,280 1440,120 L1440,720 L0,720 Z"
          fill="url(#yt404CurveDark)"
        />
      </svg>

      <div className="relative z-10 mx-auto max-w-xl text-center">
        <p className="font-mono text-sm font-medium text-[#FF0033] tabular-nums dark:text-[#FF4D6A]">
          Error 404
        </p>

        <h1 className="mt-4 font-display text-[clamp(2.5rem,5vw,4.25rem)] font-bold leading-[1.06] tracking-tight text-[#060606] dark:text-white">
          Page not found.
        </h1>

        <p className="mt-5 text-base leading-relaxed text-[#2C2C2C] sm:text-lg dark:text-white/75">
          We could not find{' '}
          <span className="break-all font-mono text-[14px] text-[#060606] dark:text-white">
            {attemptedPath}
          </span>
          . The link may be outdated or typed incorrectly.
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => onNavigateRoute('/')}
            className="inline-flex min-h-[50px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#060606] px-7 py-3 text-sm font-medium text-white transition-colors hover:bg-[#222222] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#060606] sm:w-auto whitespace-nowrap shrink-0 dark:bg-white dark:text-[#060606] dark:hover:bg-[#E8E4DF] dark:focus-visible:outline-white"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to home</span>
          </button>

          <a
            href={RELEASE.apkUrl}
            download={RELEASE.fileName}
            className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full bg-white/80 px-7 py-3 text-sm font-medium text-[#060606] ring-1 ring-black/10 transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#060606] sm:w-auto whitespace-nowrap shrink-0 dark:bg-white/[0.08] dark:text-white dark:ring-white/[0.16] dark:hover:bg-white/[0.14] dark:focus-visible:outline-white"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Download ES27. APK</span>
          </a>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-[#3D3D3D] dark:text-white/70">
          <a
            href="/store"
            onClick={(e) => {
              e.preventDefault();
              onNavigateRoute('/store');
            }}
            className="underline-offset-4 transition-colors hover:text-[#060606] hover:underline dark:hover:text-white"
          >
            Store
          </a>
          <a
            href="/instructions"
            onClick={(e) => {
              e.preventDefault();
              onNavigateRoute('/instructions');
            }}
            className="underline-offset-4 transition-colors hover:text-[#060606] hover:underline dark:hover:text-white"
          >
            Instructions
          </a>
          <a
            href="/privacy_policy"
            onClick={(e) => {
              e.preventDefault();
              onNavigateRoute('/privacy_policy');
            }}
            className="underline-offset-4 transition-colors hover:text-[#060606] hover:underline dark:hover:text-white"
          >
            Privacy Policy
          </a>
          <a
            href={`mailto:${RELEASE.contactEmail}`}
            className="underline-offset-4 transition-colors hover:text-[#060606] hover:underline dark:hover:text-white"
          >
            Contact support
          </a>
        </div>
      </div>
    </section>
  );
}
