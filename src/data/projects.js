import veloceTypingImg from '../assets/veloce-typing.jpg';
import vaultxImg from '../assets/vaultx.jpg';
import sheruAiImg from '../assets/sheru-ai.jpg';
import suhailSteelImg from '../assets/suhail-steel.jpg';
import dukaanflowImg from '../assets/dukaanflow.jpg';

/**
 * Centralized Projects Configuration
 * Add, update, or remove projects directly from this file.
 *
 * Rules:
 * - Only set `liveUrl`, `githubUrl`, or `apkUrl` when a real, verified link is ready.
 * - Buttons automatically hide when their corresponding URL is empty or null.
 */

export const projectFilters = ['All', 'Websites', 'Applications', 'AI Projects'];

export const projects = [
  {
    id: 'veloce-typing',
    index: '01',
    name: 'Veloce Typing',
    category: 'Web Application',
    filterCategories: ['Websites'],
    status: 'Web Project',
    statusType: 'active',
    version: null,
    image: veloceTypingImg,
    imageAlt: 'Veloce Typing dark monochrome typing speed test web application interface',
    summary:
      'A typing speed testing project designed to help users practice typing and evaluate their typing performance.',
    description:
      'Veloce Typing focuses on giving users a clean, distraction-free environment to practice keyboard speed and evaluate typing performance in real time.',
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
    highlights: [
      'Clean typing practice interface focused on readability',
      'Performance evaluation for tracking typing speed and consistency',
      'Built for smooth desktop and mobile browser usage',
    ],
    // Note: Provided reference asset was https://typingspeed.xo.je/logo.png (an image file, not a live page URL).
    // Set `liveUrl` once the public web app URL is confirmed and verified.
    referenceAssetUrl: 'https://typingspeed.xo.je/logo.png',
    liveUrl: '',
    githubUrl: '',
    apkUrl: '',
  },
  {
    id: 'vaultx',
    index: '02',
    name: 'VaultX',
    category: 'Android Application',
    filterCategories: ['Applications'],
    status: 'Version 1.0.0',
    statusType: 'active',
    version: '1.0.0',
    image: vaultxImg,
    imageAlt: 'VaultX minimalist dark Android mobile application showcase',
    summary:
      'An Android application project built with the intention of providing a useful mobile application experience.',
    description:
      'VaultX is an Android application project (v1.0.0) exploring mobile-first design, practical everyday utility, and clean native-style interface patterns.',
    techStack: ['Android Development Tools', 'Mobile UI/UX', 'App Architecture'],
    highlights: [
      'Version 1.0.0 Android application build',
      'Designed around a focused, minimal mobile experience',
      'Download button appears automatically once an APK URL is configured',
    ],
    liveUrl: '',
    githubUrl: '',
    // Add your verified APK download link here to enable the Download APK button.
    apkUrl: '',
  },
  {
    id: 'sheru-ai',
    index: '03',
    name: 'Sheru AI',
    category: 'AI Personal Assistant',
    filterCategories: ['AI Projects'],
    status: 'Concept / In Development',
    statusType: 'concept',
    version: null,
    image: sheruAiImg,
    imageAlt: 'Sheru AI dark monochrome autonomous AI personal assistant interface concept',
    summary:
      'An AI-powered personal assistant concept inspired by autonomous AI agents.',
    description:
      'Sheru AI is an in-development concept exploring how an intelligent personal assistant can streamline conversations, research, and everyday productivity workflows.',
    techStack: ['AI Application Concepts', 'Prompt Engineering', 'API Integration', 'JavaScript'],
    plannedTitle: 'Planned Capabilities',
    highlights: [
      'Intelligent conversations',
      'Task assistance',
      'Email workflow assistance',
      'Browser-based research',
      'Multi-step task automation',
      'Personal productivity',
    ],
    liveUrl: '',
    githubUrl: '',
    apkUrl: '',
  },
  {
    id: 'suhail-steel-billing',
    index: '04',
    name: 'Suhail Steel Industry Billing System',
    category: 'Business Management Application',
    filterCategories: ['Applications'],
    status: 'Concept / In Development',
    statusType: 'concept',
    version: null,
    image: suhailSteelImg,
    imageAlt: 'Suhail Steel Industry monochrome invoice and steel fabrication billing interface concept',
    summary:
      'A billing and invoice management application concept for steel fabrication businesses.',
    description:
      'Designed specifically around real-world steel fabrication workflows, this application concept simplifies invoicing, weight-based pricing, and customer record management.',
    techStack: ['React.js', 'JavaScript', 'Firebase', 'Data Management Concepts'],
    plannedTitle: 'Planned Features',
    highlights: [
      'Multiple items per invoice',
      'Material quantity and pricing',
      'Weight-based calculations',
      'Customer records',
      'Editable invoices',
      'WhatsApp invoice sharing',
    ],
    liveUrl: '',
    githubUrl: '',
    apkUrl: '',
  },
  {
    id: 'dukaanflow',
    index: '05',
    name: 'DukaanFlow',
    category: 'Business Management / PWA',
    filterCategories: ['Websites', 'Applications'],
    status: 'Concept',
    statusType: 'concept',
    version: null,
    image: dukaanflowImg,
    imageAlt: 'DukaanFlow minimal dark Progressive Web App shop management concept preview',
    summary:
      'A proposed digital solution to help local shopkeepers manage their business operations.',
    description:
      'DukaanFlow is a concept for a lightweight Progressive Web Application aimed at bringing simple, practical digital management tools to local retail shopkeepers.',
    techStack: ['Progressive Web Applications', 'React.js', 'Responsive Design', 'Product Planning'],
    plannedTitle: 'Concept Direction',
    highlights: [
      'Lightweight, mobile-accessible PWA experience for shopkeepers',
      'Focused on clarity and practical day-to-day store workflows',
      'Currently in the planning and concept exploration phase',
    ],
    liveUrl: '',
    githubUrl: '',
    apkUrl: '',
  },
];
