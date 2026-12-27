import { useState } from 'react';
import { APP_SCREENS } from '../config/release';

interface ShotPreviewProps {
  src: string;
  alt: string;
  className?: string;
}

function ShotPreview({ src, alt, className = '' }: ShotPreviewProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex items-center justify-center bg-[#0C0C0D] text-sm text-white/60 ${className}`}
      >
        ES27. screenshot
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`object-cover object-top ${className}`}
    />
  );
}

export function FeatureBento() {
  const homeScreen = APP_SCREENS[0];
  const editorScreen = APP_SCREENS[1];
  const terminalScreen = APP_SCREENS[2];

  return (
    <section
      id="inside"
      className="scroll-mt-20 bg-[#FBF9F6] py-20 transition-colors duration-200 sm:py-28 dark:bg-[#0F0F12]"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#575757] dark:text-white/60">Inside ES27.</p>
          <h2 className="mt-3 font-display text-[clamp(2rem,3.5vw,2.75rem)] font-bold leading-[1.12] tracking-tight text-[#060606] dark:text-white">
            A pocket studio built for real code, not toy snippets.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#454545] dark:text-white/75">
            Edit multi-file React projects, run terminal sessions in your workspace, and preview
            apps across your local network directly from Android.
          </p>
        </div>

        {/* Asymmetric 12-column bento grid */}
        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Card 1: Marquee Editor (7 cols) */}
          <article className="group flex flex-col justify-between overflow-hidden rounded-[28px] border border-black/[0.07] bg-white p-7 transition-colors duration-200 sm:p-9 lg:col-span-7 dark:border-white/[0.08] dark:bg-[#16161A]">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
              <div className="max-w-md">
                <h3 className="font-display text-2xl font-semibold tracking-tight text-[#060606] dark:text-white">
                  Multi-tab JSX editor
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#4A4A4A] dark:text-white/75">
                  Desktop-style menu bar, crisp syntax highlighting, live issue count, and a
                  dedicated quick-symbol row for brackets, arrows, quotes, and operators so typing
                  code on glass feels effortless.
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-[#5C5C5C] dark:text-white/55">
                  <span>NotesPad.jsx</span>
                  <span aria-hidden="true">·</span>
                  <span>index.html</span>
                  <span aria-hidden="true">·</span>
                  <span>Symbol toolbar</span>
                </div>
              </div>
              <div className="mx-auto w-[190px] shrink-0 overflow-hidden rounded-[22px] bg-[#0B0B0C] p-1.5 ring-1 ring-black/10 sm:mx-0 sm:w-[200px] dark:ring-white/15">
                <ShotPreview
                  src={editorScreen.src}
                  alt={editorScreen.alt}
                  className="aspect-[9/17] w-full rounded-[17px]"
                />
              </div>
            </div>
          </article>

          {/* Card 2: Built-in Terminal (5 cols) */}
          <article className="flex flex-col justify-between overflow-hidden rounded-[28px] border border-black/[0.07] bg-[#EEF2F5] p-7 transition-colors duration-200 sm:p-9 lg:col-span-5 dark:border-white/[0.08] dark:bg-[#14191F]">
            <div>
              <h3 className="font-display text-2xl font-semibold tracking-tight text-[#060606] dark:text-white">
                Built-in shell tabs
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-[#454545] dark:text-white/75">
                Open multiple Terminal ES27 1.0 tabs rooted inside{' '}
                <code className="rounded bg-black/[0.06] px-1.5 py-0.5 font-mono text-[13px] text-[#060606] dark:bg-white/[0.1] dark:text-white">
                  /data/user/0
                </code>{' '}
                and jump straight between shell, code, and preview from the bottom bar.
              </p>
            </div>
            <div className="mt-7 overflow-hidden rounded-[20px] bg-[#0B0B0C] p-1.5 ring-1 ring-black/10 dark:ring-white/15">
              <ShotPreview
                src={terminalScreen.src}
                alt={terminalScreen.alt}
                className="h-[220px] w-full rounded-[15px]"
              />
            </div>
          </article>

          {/* Card 3: Local LAN Shipping & Templates (8 cols) */}
          <article className="flex flex-col justify-between gap-8 overflow-hidden rounded-[28px] border border-black/[0.07] bg-[#F6E8DC] p-7 transition-colors duration-200 sm:p-9 md:flex-row md:items-center lg:col-span-8 dark:border-white/[0.08] dark:bg-[#1E1814]">
            <div className="max-w-md">
              <h3 className="font-display text-2xl font-semibold tracking-tight text-[#060606] dark:text-white">
                Ship on local LAN with starter templates
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-[#3F3A36] dark:text-white/75">
                Start from ready-made React, Vite, and Node.js templates like PulseDesk, Victor
                George Portfolio, and Stream App. Use Studio Tools—Live Chat, Loading Manager, and
                Agents Panel—right beside your project list.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-[#5B4F45] dark:text-white/60">
                <span>Live Chat</span>
                <span aria-hidden="true">·</span>
                <span>ESL Transfers</span>
                <span aria-hidden="true">·</span>
                <span>Templates library</span>
              </div>
            </div>
            <div className="mx-auto w-[195px] shrink-0 overflow-hidden rounded-[22px] bg-[#0B0B0C] p-1.5 ring-1 ring-black/10 md:mx-0 md:w-[205px] dark:ring-white/15">
              <ShotPreview
                src={homeScreen.src}
                alt={homeScreen.alt}
                className="aspect-[9/17] w-full rounded-[17px]"
              />
            </div>
          </article>

          {/* Card 4: Focused Dark Identity (4 cols) */}
          <article className="flex flex-col justify-between overflow-hidden rounded-[28px] border border-transparent bg-[#060606] p-7 text-white sm:p-9 lg:col-span-4 dark:border-white/[0.08] dark:bg-[#050506]">
            <div>
              <span className="font-display text-sm font-medium text-white/65">Identity</span>
            </div>

            <div className="my-10 flex items-center justify-center py-6">
              <span className="font-display text-4xl font-bold tracking-tight text-white">
                Eagle Studio
              </span>
            </div>

            <div>
              <h3 className="font-display text-2xl font-semibold tracking-tight text-white">
                Focused dark workspace
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-white/75">
                Designed on pure OLED black inside the app to keep battery use low and syntax
                contrast razor sharp while coding outdoors or late at night.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
