import { RELEASE } from '../config/release';

const POLICY_SECTIONS = [
  {
    title: 'Overview',
    body: [
      `This Privacy Policy explains how Eagle Studio handles information when you visit this website or download and use the ES27. Android application. Effective year: ${RELEASE.copyrightYear}.`,
    ],
  },
  {
    title: 'Information stored on your device',
    body: [
      'Your code files, templates, and terminal workspaces in ES27. are created and stored locally on your Android device inside the app workspace (/data/user/0). Eagle Studio does not automatically upload your local code files to a central server.',
    ],
  },
  {
    title: 'Website preferences and local storage',
    body: [
      'This download website uses browser local storage solely to remember your chosen display appearance (light or dark theme) under the key es27-theme. No tracking cookies or advertising profiles are created by this site.',
    ],
  },
  {
    title: 'External download hosting',
    body: [
      'The ES27. Android APK file is delivered from public cloud object storage. When you tap a download button, your browser connects directly to that file host to download ES27.apk, and standard server request logs may apply under that provider’s policies.',
    ],
  },
  {
    title: 'Local LAN features and external links',
    body: [
      'Local LAN preview features communicate only across the network you connect your device to. Optional external links (such as the web preview link) are governed by their respective destination policies.',
    ],
  },
  {
    title: 'Your choices',
    body: [
      'You can remove all local website preferences at any time by clearing your browser site data. Uninstalling the ES27. Android app removes local application data stored on your device.',
    ],
  },
  {
    title: 'Updates and contact',
    body: [
      `If this policy changes, updates will be published directly on this page. For privacy questions, data inquiries, or copyright matters, contact ${RELEASE.contactEmail}.`,
    ],
  },
];

export function PrivacyPolicyPage() {
  return (
    <section className="bg-[#FBF9F6] py-16 transition-colors duration-200 sm:py-24 dark:bg-[#0F0F12]">
      <div className="mx-auto max-w-[820px] px-6">
        <div className="border-b border-black/[0.08] pb-10 dark:border-white/[0.1]">
          <p className="text-sm font-medium text-[#575757] dark:text-white/60">
            Eagle Studio · {RELEASE.copyrightYear}
          </p>
          <h1 className="mt-3 font-display text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.08] tracking-tight text-[#060606] dark:text-white">
            Privacy Policy
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#454545] dark:text-white/75">
            Plain-language summary of how Eagle Studio handles local workspace files, website
            preferences, and APK downloads.
          </p>
        </div>

        <div className="divide-y divide-black/[0.08] dark:divide-white/[0.1]">
          {POLICY_SECTIONS.map((section) => (
            <article key={section.title} className="py-9">
              <h2 className="font-display text-2xl font-semibold tracking-tight text-[#060606] dark:text-white">
                {section.title}
              </h2>
              <div className="mt-4 space-y-3 text-[15px] leading-relaxed text-[#454545] dark:text-white/75">
                {section.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </article>
          ))}
        </div>

        <p className="mt-4 border-t border-black/[0.08] pt-8 text-sm text-[#575757] dark:border-white/[0.1] dark:text-white/60">
          Direct contact:{' '}
          <a
            href={`mailto:${RELEASE.contactEmail}`}
            className="font-medium text-[#060606] underline underline-offset-4 transition-colors hover:text-[#FF0033] dark:text-white dark:hover:text-[#FF4D6A]"
          >
            {RELEASE.contactEmail}
          </a>
        </p>
      </div>
    </section>
  );
}
