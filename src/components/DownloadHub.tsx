import { useState } from 'react';
import { Check, Copy, Download, ExternalLink, Smartphone } from 'lucide-react';
import { INSTALL_STEPS, RELEASE } from '../config/release';

export function DownloadHub() {
  const [copied, setCopied] = useState(false);
  const [downloadTriggered, setDownloadTriggered] = useState(false);

  async function handleCopyLink() {
    const shareUrl = RELEASE.apkUrl;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      const input = document.createElement('input');
      input.value = shareUrl;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  }

  function handleDownloadClick() {
    setDownloadTriggered(true);
    window.setTimeout(() => setDownloadTriggered(false), 5000);
  }

  return (
    <section
      id="download"
      className="scroll-mt-20 bg-[#F6F1EC] py-20 transition-colors duration-200 sm:py-24 dark:bg-[#0B0B0D]"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        {/* Main sweeping peach/mist conversion surface */}
        <div className="yt-download-canvas relative overflow-hidden rounded-[36px] border border-black/[0.06] px-7 py-14 sm:px-14 sm:py-20 dark:border-white/[0.1]">
          {/* Subtle organic wave overlay */}
          <svg
            viewBox="0 0 1200 400"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-full w-full opacity-35 dark:opacity-10"
            aria-hidden="true"
          >
            <path
              d="M0,260 C340,140 760,340 1200,120 L1200,400 L0,400 Z"
              fill="#FFFFFF"
            />
          </svg>

          <div className="relative z-10 mx-auto max-w-2xl text-center">
            <div className="mx-auto text-[#060606] dark:text-white">
              <span className="font-display text-lg font-bold tracking-tight">
                Eagle Studio
              </span>
            </div>

            <h2 className="mt-6 font-display text-[clamp(2.2rem,4vw,3.35rem)] font-bold leading-[1.08] tracking-tight text-[#060606] dark:text-white">
              Get ES27. for Android
            </h2>

            <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-[#2C2C2C] dark:text-white/75">
              Download the latest direct Android APK. Free to install with no account required to
              start editing.
            </p>

            {/* Primary download action + copy link */}
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={RELEASE.apkUrl}
                download={RELEASE.fileName}
                onClick={handleDownloadClick}
                className="inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-full bg-[#060606] px-8 py-3 text-base font-medium text-white transition-colors duration-150 hover:bg-[#222222] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#060606] sm:w-auto whitespace-nowrap shrink-0 dark:bg-white dark:text-[#060606] dark:hover:bg-[#E8E4DF] dark:focus-visible:outline-white"
              >
                <Download className="h-5 w-5" aria-hidden="true" />
                <span>Download for Android</span>
              </a>

              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex min-h-[52px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-white/80 px-6 py-3 text-sm font-medium text-[#060606] ring-1 ring-black/10 transition-colors duration-150 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#060606] sm:w-auto whitespace-nowrap shrink-0 dark:bg-white/[0.08] dark:text-white dark:ring-white/[0.16] dark:hover:bg-white/[0.14] dark:focus-visible:outline-white"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-[#060606] dark:text-white" aria-hidden="true" />
                    <span>Link copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>Copy APK link</span>
                  </>
                )}
              </button>
            </div>

            {downloadTriggered && (
              <p
                role="status"
                className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-[#060606] dark:text-white"
              >
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>
                  Download started for{' '}
                  <span className="font-mono text-[13px]">{RELEASE.fileName}</span>.
                </span>
              </p>
            )}

            {/* Clean unboxed technical details */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-sm text-[#383838] dark:text-white/75">
              <span className="inline-flex items-center gap-1.5 font-mono text-[13px] tabular-nums">
                <Smartphone className="h-4 w-4 text-[#060606] dark:text-white" aria-hidden="true" />
                v{RELEASE.version}
              </span>
              <span aria-hidden="true">·</span>
              <span>{RELEASE.minAndroid}</span>
              <span aria-hidden="true">·</span>
              <span>{RELEASE.architecture}</span>
              <span aria-hidden="true">·</span>
              <span>{RELEASE.releaseDate}</span>
            </div>

            {/* Direct URL reference */}
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-xs text-[#4A4A4A] dark:text-white/60">
              <span className="truncate font-mono">{RELEASE.fileName}</span>
              <a
                href={`https://${RELEASE.previewUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-[#060606] underline underline-offset-4 hover:text-[#FF0033] whitespace-nowrap shrink-0 dark:text-white dark:hover:text-[#FF4D6A]"
              >
                <span>Web preview</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* 3-step Android install guide */}
        <div
          id="install"
          className="scroll-mt-24 mt-16 border-t border-black/[0.08] pt-14 dark:border-white/[0.1]"
        >
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-medium text-[#575757] dark:text-white/60">Install guide</p>
              <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#060606] sm:text-3xl dark:text-white">
                Up and running in three steps.
              </h3>
            </div>
            <p className="font-mono text-xs text-[#575757] tabular-nums dark:text-white/55">
              Package: {RELEASE.packageId}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-3">
            {INSTALL_STEPS.map((step) => (
              <div
                key={step.title}
                className="border-t border-black/[0.08] pt-6 dark:border-white/[0.1]"
              >
                <h4 className="font-display text-lg font-semibold text-[#060606] dark:text-white">
                  {step.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#4A4A4A] dark:text-white/70">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
