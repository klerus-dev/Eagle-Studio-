import { Download } from 'lucide-react';
import { RELEASE } from '../config/release';

const INSTRUCTION_SECTIONS = [
  {
    title: 'Installing the Android APK',
    body: [
      'Download ES27.apk using the download button on this page or from the main site. Wait until the browser finishes saving the full file.',
      'Open ES27.apk from your notification shade or your phone Downloads folder. When Android prompts for permission to install unknown apps, enable the switch for your browser and continue installation.',
      'After installation completes, you may turn off the unknown apps permission in Android settings at any time.',
    ],
  },
  {
    title: 'Getting around the workspace',
    body: [
      'The bottom navigation bar switches smoothly between five main views: Home (templates and Studio Tools), Cloud, Code Editor, Terminal, and Web preview.',
      'Home lists your featured project launch card, the Studio Tools shelf (Live Chat, Loading Manager, Agents Panel), and ready-to-use templates.',
    ],
  },
  {
    title: 'Editing code with the JSX editor',
    body: [
      'Open any project file such as NotesPad.jsx or index.html in tabs along the top of the editor. Use the top menu bar (File, Edit, Selection, View, Go, Run) and undo/redo buttons for quick edits.',
      'A dedicated symbol bar sits directly above your mobile keyboard with quick access to brackets, parentheses, arrow functions, semicolons, quotes, angle brackets, slashes, and hash characters.',
    ],
  },
  {
    title: 'Using Terminal ES27',
    body: [
      'Tap the terminal icon in the bottom navigation bar to open Terminal ES27 1.0. Workspaces are rooted at /data/user/0.',
      'Tap the plus button beside the active tab to open additional shell sessions without closing your current work.',
    ],
  },
  {
    title: 'Previewing over local LAN',
    body: [
      'Connect your Android phone and any computer or test device to the same Wi-Fi network. Use the Home dashboard and Loading Manager to transfer and preview builds directly over your local LAN.',
    ],
  },
  {
    title: 'Updating and troubleshooting',
    body: [
      'To update ES27., install a newer ES27.apk directly over your existing installation so files inside your workspace remain intact.',
      `If the package fails to parse or will not open, check that your device runs ${RELEASE.minAndroid} or newer and re-download the APK. For direct help, email ${RELEASE.contactEmail}.`,
    ],
  },
];

export function InstructionsPage() {
  return (
    <section className="bg-[#FBF9F6] py-16 transition-colors duration-200 sm:py-24 dark:bg-[#0F0F12]">
      <div className="mx-auto max-w-[820px] px-6">
        <div className="border-b border-black/[0.08] pb-10 dark:border-white/[0.1]">
          <p className="text-sm font-medium text-[#575757] dark:text-white/60">
            {RELEASE.fullName}
          </p>
          <h1 className="mt-3 font-display text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.08] tracking-tight text-[#060606] dark:text-white">
            Instructions
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#454545] dark:text-white/75">
            Setup and usage guide for installing ES27. on Android, editing code, using Terminal
            ES27, and shipping over your local LAN.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <a
              href={RELEASE.apkUrl}
              download={RELEASE.fileName}
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#060606] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#222222] dark:bg-white dark:text-[#060606] dark:hover:bg-[#E8E4DF]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download {RELEASE.fileName}</span>
            </a>
            <span className="font-mono text-xs text-[#575757] tabular-nums dark:text-white/55">
              v{RELEASE.version} · {RELEASE.minAndroid}
            </span>
          </div>
        </div>

        <div className="divide-y divide-black/[0.08] dark:divide-white/[0.1]">
          {INSTRUCTION_SECTIONS.map((section) => (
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
      </div>
    </section>
  );
}
