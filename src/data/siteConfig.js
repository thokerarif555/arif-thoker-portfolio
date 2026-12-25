/**
 * Centralized Personal & Brand Configuration
 * Edit this file to update your personal details, availability, links, or contact settings.
 */

export const siteConfig = {
  brandName: 'ARIF THOKER',
  fullName: 'Arif Thoker',
  professionalTitle: 'Aspiring Full-Stack Developer | Web & App Developer',
  location: 'Kulgam, Jammu & Kashmir, India',
  philosophy: 'FOCUS. DISCIPLINE. EXECUTION.',
  mainTagline: 'I BUILD DIGITAL EXPERIENCES THAT SOLVE REAL PROBLEMS.',
  secondaryTagline: 'From an idea to a fully functional digital product.',

  hero: {
    headlineLine1: 'Building Digital Experiences.',
    headlineLine2: 'Turning Ideas Into Reality.',
    supportingText:
      'I develop modern websites, applications, and digital solutions with a focus on functionality, performance, and user experience.',
    primaryCta: { label: 'Explore My Work', href: '#projects' },
    secondaryCta: { label: "Let's Work Together", href: '#contact' },
  },

  // Manually control the availability indicator shown in the Hero section.
  // Options for status: 'available' | 'limited' | 'busy'
  availability: {
    enabled: true,
    status: 'available',
    label: 'Available for freelance projects',
  },

  // Optional profile photo slot.
  // Replace `null` with an imported image or public path (e.g. './profile.jpg').
  profileImage: null,
  profileImageAlt: 'Arif Thoker — Developer from Jammu & Kashmir',

  about: {
    intro:
      'I am an aspiring developer from Jammu & Kashmir with a strong interest in web development, application development, AI-powered tools, and technology.',
    paragraphs: [
      'I started learning HTML and CSS and gradually became interested in building complete digital products.',
      'My goal is to become a professional software developer and freelancer, building applications and websites that solve actual problems for individuals and businesses.',
      'I enjoy experimenting with new technologies, exploring AI development tools, designing interfaces, and converting ideas into working products.',
      'I believe in continuous learning, practical execution, and building something meaningful rather than just learning theory.',
    ],
    pillars: [
      {
        label: 'Focus',
        description: 'Prioritizing real-world utility, clear interfaces, and purposeful engineering over noise.',
      },
      {
        label: 'Discipline',
        description: 'Consistent daily learning, clean code structure, and steady progress toward mastery.',
      },
      {
        label: 'Execution',
        description: 'Turning concepts into functional, responsive products that people can actually use.',
      },
    ],
    highlights: [
      { label: 'Based in', value: 'Kulgam, J&K' },
      { label: 'Focus', value: 'Web & App Dev' },
      { label: 'Approach', value: 'Practical Execution' },
      { label: 'Mindset', value: 'Continuous Learning' },
    ],
  },

  social: {
    email: 'programmingmail@gmail.com',
    github: {
      username: 'aarifthokerr-tech',
      url: 'https://github.com/aarifthokerr-tech',
    },
    instagram: {
      handle: '@arif.thoker_',
      url: 'https://instagram.com/arif.thoker_',
    },
    // Leave empty until you configure a real WhatsApp number (digits with country code, e.g. '919876543210').
    whatsappNumber: '',
  },

  contact: {
    heading: "Have an Idea? Let's Build Something.",
    subheading:
      'Share your website or application idea below. Whether it is a business site, portfolio, or custom digital tool, I will review the scope and respond promptly.',
    // Optional: Paste a secure public form endpoint (e.g. Formspree URL) to send emails directly.
    // Never place private API keys or secret tokens in this file.
    // When left empty, the form validates inputs and opens a pre-filled mailto: draft with a copy fallback.
    formEndpoint: '',
    projectTypes: [
      'Business Website',
      'Portfolio Website',
      'Landing Page',
      'Responsive Website',
      'Basic Web Application',
      'Website Redesign',
      'Business Automation Solution',
      'Other',
    ],
    budgetRanges: [
      'Prefer to discuss',
      'Under ₹5,000',
      '₹5,000 – ₹15,000',
      '₹15,000 – ₹30,000',
      '₹30,000+',
    ],
  },

  navLinks: [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Services', href: '#services' },
    { label: 'Contact', href: '#contact' },
  ],

  offer: {
    title: '1 Month of Free Upgrades + 3 Months of Maintenance',
    disclaimer: 'Subject to project scope and agreement.',
  },

  footer: {
    tagline: 'Designed with purpose. Built with discipline.',
  },
};
