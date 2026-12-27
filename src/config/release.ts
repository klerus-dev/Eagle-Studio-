export interface AppScreen {
  id: 'home' | 'editor' | 'terminal';
  label: string;
  caption: string;
  src: string;
  alt: string;
}

export interface InstallStep {
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const RELEASE = {
  appName: 'ES27.',
  fullName: 'Eagle Studio 2027',
  contactEmail: 'klerustumsiime@gmail.com',
  copyrightYear: '2027',
  previewUrl: 'klerus2026.vercel.app',
  version: '1.0.0',
  releaseDate: 'December 2026',
  platform: 'Android 8.0+',
  architecture: 'ARM64 · Universal APK',
  fileName: 'ES27.apk',
  // Direct Android APK download link
  apkUrl: 'https://datncgmjtdckdkfiaxmq.supabase.co/storage/v1/object/public/ES27/ES27.apk',
  packageId: 'dev.klerry.es27',
  minAndroid: 'Android 8.0 (API 26)',
  sizeLabel: 'Direct Android APK',
} as const;

// Add your live PayPal payment or subscription URLs here when ready
export const PAYPAL_CHECKOUT_LINKS = {
  starter: {
    monthly: '',
    annual: '',
  },
  pro: {
    monthly: '',
    annual: '',
  },
  team: {
    monthly: '',
    annual: '',
  },
} as const;

export const APP_SCREENS: AppScreen[] = [
  {
    id: 'home',
    label: 'Home',
    caption: 'Studio Tools, Templates, and local LAN launch in one dark home workspace.',
    src: '/assets/aistudio/image_c6ed7d1f.png',
    alt: 'ES27 Android home screen showing Eagle Studio 2027, Studio Tools, and project templates',
  },
  {
    id: 'editor',
    label: 'Editor',
    caption: 'Syntax-highlighted JSX/HTML editor with tabs and a mobile symbol keyboard bar.',
    src: '/assets/aistudio/image_3677ff8c.png',
    alt: 'ES27 Android code editor with NotesPad.jsx open, syntax highlighting, and symbol toolbar',
  },
  {
    id: 'terminal',
    label: 'Terminal',
    caption: 'Multi-tab Terminal ES27 1.0 shell rooted at /data/user/0 with quick navigation.',
    src: '/assets/aistudio/image_f934c13d.png',
    alt: 'ES27 Android built-in terminal showing Terminal ES27 1.0 prompt at /data/user/0',
  },
];

export const INSTALL_STEPS: InstallStep[] = [
  {
    title: 'Download the Android APK',
    description:
      'Tap the Download for Android button above to save ES27.apk directly to your device.',
  },
  {
    title: 'Allow browser installation',
    description:
      'Open the finished file from your notifications or Downloads folder, then enable Install unknown apps for your browser when prompted.',
  },
  {
    title: 'Open ES27. and ship locally',
    description:
      'Launch Eagle Studio 2027, pick a starter template or open the JSX editor, and preview directly across your local LAN.',
  },
];

export const RELEASE_HIGHLIGHTS = [
  {
    version: '1.0.0',
    date: 'December 2026',
    title: 'Initial Android release',
    notes: [
      'Added full-screen multi-tab code editor with syntax highlighting for JSX and HTML plus a mobile quick-symbol row.',
      'Included Terminal ES27 1.0 shell tabs rooted at /data/user/0.',
      'Shipped starter templates including Victor George Portfolio, PulseDesk, and Stream App.',
      'Added Studio Tools shelf for Live Chat (Voice AI), Loading Manager (ESL Transfers), and Agents Panel.',
      'Enabled local LAN project shipping directly from the home dashboard.',
    ],
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Which Android devices are supported?',
    answer:
      'ES27. targets Android 8.0 (Oreo) and newer phones and tablets. Both modern 64-bit ARM64 handsets and universal devices can install the APK directly.',
  },
  {
    question: 'Why does Android ask about unknown apps?',
    answer:
      'Because ES27. is distributed directly as an APK instead of a third-party app store, Android asks for one-time permission to install APKs downloaded from your browser. You can turn that permission back off after installing.',
  },
  {
    question: 'How does local LAN shipping work?',
    answer:
      'Connect your phone and computer to the same Wi-Fi network. Projects opened in ES27. can be previewed and transferred across your local LAN with the built-in Studio Tools.',
  },
  {
    question: 'Do I lose my files when updating to a newer APK?',
    answer:
      'No. Install the newer APK over your existing ES27. build to keep projects stored inside your local workspace intact.',
  },
  {
    question: 'How can I contact support or report an issue?',
    answer:
      'Send questions, bug reports, or feedback directly to klerustumsiime@gmail.com.',
  },
];
