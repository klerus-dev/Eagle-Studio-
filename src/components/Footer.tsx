import { type MouseEvent } from 'react';
import { RELEASE } from '../config/release';

interface FooterProps {
  onNavigateSection: (hash: string) => void;
}

export function Footer({ onNavigateSection }: FooterProps) {
  function handleSectionClick(event: MouseEvent<HTMLAnchorElement>, hash: string) {
    event.preventDefault();
    onNavigateSection(hash);
  }

  return (
    <footer className="border-t border-black/[0.06] bg-[#F4EFEA] transition-colors duration-200 dark:border-white/[0.08] dark:bg-[#0B0B0D]">
      <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-8 px-6 py-12 md:flex-row md:items-center">
        <div className="flex flex-col gap-1.5">
          <a
            href="/#overview"
            onClick={(e) => handleSectionClick(e, '#overview')}
            className="font-display text-lg font-bold tracking-tight text-[#060606] dark:text-white"
          >
            Eagle Studio
          </a>
          <p className="text-sm text-[#575757] dark:text-white/60">
            {RELEASE.fullName} ·{' '}
            <a
              href={`mailto:${RELEASE.contactEmail}`}
              className="underline-offset-4 transition-colors hover:text-[#060606] hover:underline dark:hover:text-white"
            >
              {RELEASE.contactEmail}
            </a>
          </p>
        </div>

        <nav
          className="flex flex-wrap items-center gap-6 text-sm font-medium text-[#3D3D3D] dark:text-white/70"
          aria-label="Footer navigation"
        >
          <a
            href="/#overview"
            onClick={(e) => handleSectionClick(e, '#overview')}
            className="underline-offset-4 transition-colors hover:text-[#060606] hover:underline dark:hover:text-white"
          >
            Overview
          </a>
          <a
            href="/#inside"
            onClick={(e) => handleSectionClick(e, '#inside')}
            className="underline-offset-4 transition-colors hover:text-[#060606] hover:underline dark:hover:text-white"
          >
            Inside ES27
          </a>
          <a
            href="/#install"
            onClick={(e) => handleSectionClick(e, '#install')}
            className="underline-offset-4 transition-colors hover:text-[#060606] hover:underline dark:hover:text-white"
          >
            Install
          </a>
          <a
            href="/#releases"
            onClick={(e) => handleSectionClick(e, '#releases')}
            className="underline-offset-4 transition-colors hover:text-[#060606] hover:underline dark:hover:text-white"
          >
            Releases
          </a>
        </nav>

        <p className="text-xs text-[#575757] dark:text-white/50">
          © {RELEASE.copyrightYear} Eagle Studio. Built for Android.
        </p>
      </div>
    </footer>
  );
}
