import { type MouseEvent } from 'react';
import { RELEASE } from '../config/release';

interface FooterProps {
  onNavigateSection: (hash: string) => void;
  onNavigateRoute: (path: string) => void;
}

export function Footer({ onNavigateSection, onNavigateRoute }: FooterProps) {
  function handleSectionClick(event: MouseEvent<HTMLAnchorElement>, hash: string) {
    event.preventDefault();
    onNavigateSection(hash);
  }

  function handleRouteClick(event: MouseEvent<HTMLAnchorElement>, path: string) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    event.preventDefault();
    onNavigateRoute(path);
  }

  const linkClass =
    'text-sm text-[#3D3D3D] underline-offset-4 transition-colors hover:text-[#060606] hover:underline dark:text-white/70 dark:hover:text-white';

  return (
    <footer className="border-t border-black/[0.06] bg-[#F4EFEA] transition-colors duration-200 dark:border-white/[0.08] dark:bg-[#0B0B0D]">
      <div className="mx-auto max-w-[1200px] px-6 py-14 sm:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <a
              href="/#overview"
              onClick={(e) => handleSectionClick(e, '#overview')}
              className="font-display text-xl font-bold tracking-tight text-[#060606] dark:text-white"
            >
              Eagle Studio
            </a>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#575757] dark:text-white/65">
              ES27. brings a full JSX code editor, terminal shell, starter templates, and local LAN
              shipping to Android.
            </p>
            <p className="mt-4 text-sm text-[#575757] dark:text-white/65">
              <a
                href={`mailto:${RELEASE.contactEmail}`}
                className="underline-offset-4 transition-colors hover:text-[#060606] hover:underline dark:hover:text-white"
              >
                {RELEASE.contactEmail}
              </a>
            </p>
          </div>

          {/* Product */}
          <div className="lg:col-span-2 lg:col-start-6">
            <h2 className="font-display text-sm font-semibold text-[#060606] dark:text-white">
              Product
            </h2>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a
                  href="/#overview"
                  onClick={(e) => handleSectionClick(e, '#overview')}
                  className={linkClass}
                >
                  Overview
                </a>
              </li>
              <li>
                <a
                  href="/#inside"
                  onClick={(e) => handleSectionClick(e, '#inside')}
                  className={linkClass}
                >
                  Inside ES27
                </a>
              </li>
              <li>
                <a
                  href="/store"
                  onClick={(e) => handleRouteClick(e, '/store')}
                  className={linkClass}
                >
                  Store
                </a>
              </li>
              <li>
                <a
                  href="/pricing"
                  onClick={(e) => handleRouteClick(e, '/pricing')}
                  className={linkClass}
                >
                  Pricing
                </a>
              </li>
              <li>
                <a href={RELEASE.apkUrl} download={RELEASE.fileName} className={linkClass}>
                  Download APK
                </a>
              </li>
              <li>
                <a
                  href={`https://${RELEASE.previewUrl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  Web preview
                </a>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div className="lg:col-span-2">
            <h2 className="font-display text-sm font-semibold text-[#060606] dark:text-white">
              Resources
            </h2>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a
                  href="/instructions"
                  onClick={(e) => handleRouteClick(e, '/instructions')}
                  className={linkClass}
                >
                  Instructions
                </a>
              </li>
              <li>
                <a
                  href="/#install"
                  onClick={(e) => handleSectionClick(e, '#install')}
                  className={linkClass}
                >
                  Install guide
                </a>
              </li>
              <li>
                <a
                  href="/#releases"
                  onClick={(e) => handleSectionClick(e, '#releases')}
                  className={linkClass}
                >
                  Releases
                </a>
              </li>
              <li>
                <a
                  href="/#releases"
                  onClick={(e) => handleSectionClick(e, '#releases')}
                  className={linkClass}
                >
                  Changelog
                </a>
              </li>
            </ul>
          </div>

          {/* Account & Legal */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-sm font-semibold text-[#060606] dark:text-white">
              Account &amp; Legal
            </h2>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a
                  href="/accounts_signin"
                  onClick={(e) => handleRouteClick(e, '/accounts_signin')}
                  className={linkClass}
                >
                  Sign in
                </a>
              </li>
              <li>
                <a
                  href="/privacy_policy"
                  onClick={(e) => handleRouteClick(e, '/privacy_policy')}
                  className={linkClass}
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href={`mailto:${RELEASE.contactEmail}`} className={linkClass}>
                  Contact support
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${RELEASE.contactEmail}?subject=Copyright%20Inquiry`}
                  className={linkClass}
                >
                  Copyright inquiries
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom row */}
        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-black/[0.06] pt-6 sm:flex-row sm:items-center dark:border-white/[0.08]">
          <p className="text-xs text-[#575757] dark:text-white/55">
            © {RELEASE.copyrightYear} Eagle Studio. Built for Android.
          </p>
          <p className="font-mono text-xs text-[#575757] tabular-nums dark:text-white/50">
            {RELEASE.fileName} · v{RELEASE.version} · {RELEASE.platform}
          </p>
        </div>
      </div>
    </footer>
  );
}
