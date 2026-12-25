/**
 * Centralized Technical Skills Configuration
 * No fabricated percentages — clearly distinguished by stage:
 *   stage: 'current' | 'learning' | 'future'
 */

export const skillStages = [
  {
    id: 'current',
    label: 'Current Skills',
    description: 'Technologies and concepts I actively work with to build websites and digital products.',
  },
  {
    id: 'learning',
    label: 'Currently Learning',
    description: 'Languages and tooling I am actively studying and practicing right now.',
  },
  {
    id: 'future',
    label: 'Future Learning',
    description: 'Core programming languages planned on my long-term software development roadmap.',
  },
];

export const skillCategories = [
  {
    id: 'frontend',
    title: 'Frontend',
    icon: 'Layout',
    summary: 'Building responsive, clean, and modern user interfaces.',
    items: [
      { name: 'HTML5', stage: 'current' },
      { name: 'CSS3', stage: 'current' },
      { name: 'JavaScript', stage: 'current' },
      { name: 'Responsive Web Design', stage: 'current' },
      { name: 'React.js', stage: 'current' },
      { name: 'Tailwind CSS', stage: 'current' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend & Database',
    icon: 'Database',
    summary: 'Connecting interfaces with authentication, APIs, and structured data.',
    items: [
      { name: 'Firebase', stage: 'current' },
      { name: 'Authentication Systems', stage: 'current' },
      { name: 'Backend Fundamentals', stage: 'learning' },
      { name: 'API Integration', stage: 'current' },
      { name: 'Data Management Concepts', stage: 'learning' },
    ],
  },
  {
    id: 'languages',
    title: 'Programming Languages',
    icon: 'Code2',
    summary: 'Current foundation and planned expansion into versatile languages.',
    items: [
      { name: 'JavaScript', stage: 'current' },
      { name: 'Python', stage: 'learning' },
      { name: 'Java', stage: 'future' },
      { name: 'Kotlin', stage: 'future' },
      { name: 'C++', stage: 'future' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Platforms',
    icon: 'Wrench',
    summary: 'Practical development environment across desktop and mobile workflows.',
    items: [
      { name: 'GitHub', stage: 'current' },
      { name: 'Google AI Studio', stage: 'current' },
      { name: 'Google Antigravity', stage: 'current' },
      { name: 'Acode', stage: 'current' },
      { name: 'Termux', stage: 'current' },
      { name: 'Android Development Tools', stage: 'learning' },
    ],
  },
  {
    id: 'ai',
    title: 'AI & Development',
    icon: 'Sparkles',
    summary: 'Leveraging AI workflows, interface design, and product thinking.',
    items: [
      { name: 'AI-assisted Development', stage: 'current' },
      { name: 'AI Application Concepts', stage: 'learning' },
      { name: 'Prompt Engineering', stage: 'current' },
      { name: 'UI/UX Design', stage: 'current' },
      { name: 'Product Planning', stage: 'current' },
      { name: 'Progressive Web Applications', stage: 'learning' },
    ],
  },
];
