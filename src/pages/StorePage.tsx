import { useState } from 'react';
import { Download, ExternalLink, X } from 'lucide-react';
import { RELEASE } from '../config/release';

type StoreCategory = 'all' | 'app' | 'templates' | 'tools';

interface StoreItem {
  id: string;
  title: string;
  category: Exclude<StoreCategory, 'all'>;
  summary: string;
  details: string;
  meta: string;
  actionLabel: string;
  href?: string;
  isDownload?: boolean;
}

const STORE_ITEMS: StoreItem[] = [
  {
    id: 'es27-android',
    title: 'ES27. for Android',
    category: 'app',
    summary:
      'Complete mobile development studio with a multi-tab JSX editor, built-in Terminal ES27 1.0 shell, and local LAN preview.',
    details:
      'Direct Android APK distribution built for Android 8.0 (API 26) and newer devices. Install directly without a store account, open starter templates, and edit code offline on your phone.',
    meta: `v${RELEASE.version} · ${RELEASE.minAndroid} · Free`,
    actionLabel: 'Download APK',
    href: RELEASE.apkUrl,
    isDownload: true,
  },
  {
    id: 'victor-george-portfolio',
    title: 'Victor George Portfolio',
    category: 'templates',
    summary: 'Designer and builder portfolio layout with project modal showcases.',
    details:
      'Included inside the ES27. Templates shelf. Open the app, select Victor George Portfolio, and customize files directly in the JSX editor before shipping over local LAN.',
    meta: '3 files · Included in ES27.',
    actionLabel: 'View details',
  },
  {
    id: 'pulsedesk',
    title: 'PulseDesk',
    category: 'templates',
    summary: 'React, Vite, and Node.js task board and notes workspace starter.',
    details:
      'Built for quick local testing on Android. Ships with NotesPad.jsx and project files ready for editing in the multi-tab code editor.',
    meta: '0.1 MB · React, Vite · Included in ES27.',
    actionLabel: 'View details',
  },
  {
    id: 'stream-app',
    title: 'Stream App',
    category: 'templates',
    summary: 'Dark video interface starter template with embedded media layout.',
    details:
      'Designed around high-contrast dark surfaces matching the ES27. workspace aesthetic. Available directly from the Templates library inside the app.',
    meta: '3 files · Included in ES27.',
    actionLabel: 'View details',
  },
  {
    id: 'live-chat',
    title: 'Live Chat',
    category: 'tools',
    summary: 'Voice AI assistant module inside the Studio Tools shelf.',
    details:
      'Accessible straight from the ES27. Home screen under Studio Tools. Requires installing the Android app.',
    meta: 'Voice AI · Studio Tools',
    actionLabel: 'View details',
  },
  {
    id: 'loading-manager',
    title: 'Loading Manager',
    category: 'tools',
    summary: 'ESL transfer manager for moving project builds cleanly on local LAN.',
    details:
      'Built into the ES27. Home screen under Studio Tools to help organize and track local project transfers.',
    meta: 'ESL Transfers · Studio Tools',
    actionLabel: 'View details',
  },
  {
    id: 'agents-panel',
    title: 'Agents Panel',
    category: 'tools',
    summary: 'Workspace companion panel included on the ES27. Studio Tools shelf.',
    details:
      'Included with the Android build so you can manage helper workflows alongside your editor and terminal tabs.',
    meta: 'esbp · Studio Tools',
    actionLabel: 'View details',
  },
];

const CATEGORIES: { id: StoreCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'app', label: 'App' },
  { id: 'templates', label: 'Templates' },
  { id: 'tools', label: 'Studio Tools' },
];

export function StorePage() {
  const [filter, setFilter] = useState<StoreCategory>('all');
  const [selectedItem, setSelectedItem] = useState<StoreItem | null>(null);

  const visibleItems =
    filter === 'all' ? STORE_ITEMS : STORE_ITEMS.filter((item) => item.category === filter);

  return (
    <section className="yt-hero-canvas min-h-[calc(100vh-4rem)] border-b border-black/[0.06] py-16 transition-colors duration-200 sm:py-24 dark:border-white/[0.08]">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#3D3D3D] dark:text-white/70">
              {RELEASE.fullName}
            </p>
            <h1 className="mt-3 font-display text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.08] tracking-tight text-[#060606] dark:text-white">
              Store
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#2C2C2C] dark:text-white/75">
              Download the ES27. Android APK and browse the templates and Studio Tools included
              inside the app.
            </p>
          </div>

          <div
            className="inline-flex w-fit items-center gap-1 rounded-full bg-white/75 p-1 ring-1 ring-black/[0.08] backdrop-blur-md dark:bg-white/[0.08] dark:ring-white/[0.12]"
            role="tablist"
            aria-label="Filter store items"
          >
            {CATEGORIES.map((category) => {
              const isActive = filter === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setFilter(category.id)}
                  className={`min-h-[38px] cursor-pointer rounded-full px-4 py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#060606] dark:focus-visible:outline-white ${
                    isActive
                      ? 'bg-[#060606] text-white dark:bg-white dark:text-[#060606]'
                      : 'text-[#272727] hover:bg-black/5 hover:text-[#060606] dark:text-white/75 dark:hover:bg-white/10 dark:hover:text-white'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Store Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((item) => {
            const isMarquee = item.id === 'es27-android';
            return (
              <article
                key={item.id}
                className={`flex flex-col justify-between rounded-[28px] border border-black/[0.07] p-7 transition-colors duration-200 dark:border-white/[0.08] ${
                  isMarquee
                    ? 'bg-[#060606] text-white md:col-span-2 dark:bg-[#16161A]'
                    : 'bg-white/90 text-[#060606] dark:bg-[#141418] dark:text-white'
                }`}
              >
                <div>
                  <p
                    className={`text-xs font-medium ${
                      isMarquee ? 'text-white/65' : 'text-[#575757] dark:text-white/55'
                    }`}
                  >
                    {item.meta}
                  </p>
                  <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight">
                    {item.title}
                  </h2>
                  <p
                    className={`mt-3 text-[15px] leading-relaxed ${
                      isMarquee ? 'max-w-xl text-white/80' : 'text-[#4A4A4A] dark:text-white/75'
                    }`}
                  >
                    {item.summary}
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  {item.isDownload && item.href ? (
                    <a
                      href={item.href}
                      download={RELEASE.fileName}
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-white px-6 py-2 text-sm font-medium text-[#060606] whitespace-nowrap shrink-0 transition-colors hover:bg-[#E8E4DF]"
                    >
                      <Download className="h-4 w-4" aria-hidden="true" />
                      <span>{item.actionLabel}</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setSelectedItem(item)}
                      className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-full bg-[#060606] px-6 py-2 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#222222] dark:bg-white dark:text-[#060606] dark:hover:bg-[#E8E4DF]"
                    >
                      {item.actionLabel}
                    </button>
                  )}

                  {isMarquee && (
                    <a
                      href={`https://${RELEASE.previewUrl}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-1.5 px-3 text-sm font-medium text-white/85 underline-offset-4 hover:text-white hover:underline whitespace-nowrap shrink-0"
                    >
                      <span>Web preview</span>
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Item details modal */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-6 backdrop-blur-sm"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="w-full max-w-md rounded-[28px] border border-black/[0.08] bg-[#FBF9F6] p-7 text-[#060606] shadow-2xl dark:border-white/[0.1] dark:bg-[#141418] dark:text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#575757] dark:text-white/55">
                  {selectedItem.meta}
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold tracking-tight">
                  {selectedItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Close details"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center text-[#060606] transition-opacity hover:opacity-65 dark:text-white"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <p className="mt-4 text-[15px] leading-relaxed text-[#454545] dark:text-white/75">
              {selectedItem.details}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={RELEASE.apkUrl}
                download={RELEASE.fileName}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#060606] px-6 py-2 text-sm font-medium text-white transition-colors hover:bg-[#222222] dark:bg-white dark:text-[#060606] dark:hover:bg-[#E8E4DF]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Get ES27. APK</span>
              </a>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-full px-4 py-2 text-sm font-medium text-[#3D3D3D] transition-colors hover:text-[#060606] dark:text-white/70 dark:hover:text-white"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
