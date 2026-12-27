import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS, RELEASE, RELEASE_HIGHLIGHTS } from '../config/release';

export function ReleasesAndFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="releases"
      className="scroll-mt-20 border-t border-black/[0.06] bg-[#FBF9F6] py-20 transition-colors duration-200 sm:py-24 dark:border-white/[0.08] dark:bg-[#0F0F12]"
    >
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-16 px-6 lg:grid-cols-12">
        {/* Release Notes */}
        <div className="lg:col-span-5">
          <p className="text-sm font-medium text-[#575757] dark:text-white/60">Releases</p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#060606] dark:text-white">
            Changelog
          </h2>

          <div className="mt-8 space-y-8">
            {RELEASE_HIGHLIGHTS.map((entry) => (
              <div
                key={entry.version}
                className="border-t border-black/[0.08] pt-6 dark:border-white/[0.1]"
              >
                <div className="flex items-center gap-2 text-xs font-medium text-[#575757] dark:text-white/60">
                  <span className="font-mono text-[#060606] tabular-nums dark:text-white">
                    v{entry.version}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{entry.date}</span>
                </div>
                <h3 className="mt-2 font-display text-xl font-semibold text-[#060606] dark:text-white">
                  {entry.title}
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#454545] dark:text-white/75">
                  {entry.notes.map((note) => (
                    <li key={note} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF0033] dark:bg-[#FF4D6A]"
                        aria-hidden="true"
                      />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ */}
        <div className="lg:col-span-7">
          <p className="text-sm font-medium text-[#575757] dark:text-white/60">Questions</p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#060606] dark:text-white">
            Before you install
          </h2>

          <div className="mt-8 divide-y divide-black/[0.08] border-y border-black/[0.08] dark:divide-white/[0.1] dark:border-white/[0.1]">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex min-h-[60px] w-full cursor-pointer items-center justify-between gap-4 py-5 text-left font-display text-base font-semibold text-[#060606] transition-colors hover:text-[#272727] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#060606] sm:text-lg dark:text-white dark:hover:text-white/85 dark:focus-visible:outline-white"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#575757] transition-transform duration-200 dark:text-white/55 ${
                        isOpen ? 'rotate-180 text-[#060606] dark:text-white' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-6 pr-8 text-[15px] leading-relaxed text-[#4A4A4A] dark:text-white/70">
                      {item.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          <p className="mt-6 text-sm text-[#575757] dark:text-white/60">
            Questions or copyright inquiries? Contact{' '}
            <a
              href={`mailto:${RELEASE.contactEmail}`}
              className="font-medium text-[#060606] underline underline-offset-4 transition-colors hover:text-[#FF0033] dark:text-white dark:hover:text-[#FF4D6A]"
            >
              {RELEASE.contactEmail}
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
