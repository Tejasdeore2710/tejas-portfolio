export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  points: string[];
  accent: 'cyan' | 'purple' | 'green' | 'pink';
}

export const experiences: ExperienceItem[] = [
  {
    role: 'Java Full Stack Development Intern',
    company: 'Capgemini & Symbiosis Skill and Professional University',
    period: 'Feb 2026 – May 2026',
    points: [
      'Java Full Stack Development',
      'Spring Boot',
      'REST APIs',
      'SQL',
      'MySQL',
      'Postman',
      'Git/GitHub',
      'Agile methodology',
      'SDLC',
      'Debugging',
      'Backend integration',
    ],
    accent: 'cyan',
  },
  {
    role: 'Software Development Intern',
    company: 'Bluestock.in',
    period: 'Apr 2025 – May 2025',
    points: [
  'Django REST APIs',
  'Backend development',
  'Frontend integration',
  'API optimization',
  'REST API development',
],
    accent: 'purple',
  },
];
