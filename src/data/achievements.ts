export interface Achievement {
  title: string;
  description: string;
  icon: string; // lucide icon name
  accent: 'cyan' | 'purple' | 'green' | 'pink';
}

export const achievements: Achievement[] = [
  {
    title: 'Oracle Cloud Infrastructure Certified Generative AI Professional',
    description: 'Certified on Oracle Cloud Infrastructure Generative AI services and concepts.',
    icon: 'CloudCog',
    accent: 'cyan',
  },
  {

  title: 'Java Full Stack Development – Symbiosis Skills and Professional University',
  description: 'Completed Java Full Stack Development training covering Java, Spring Boot, REST APIs, SQL, MySQL, Postman, Git/GitHub and Agile practices.',
  icon: 'Coffee',
  accent: 'purple',
  },
  {
    title: 'Python Essentials — Cisco Networking Academy',
    description: 'Completed Python Essentials certification through Cisco Networking Academy.',
    icon: 'FileCode2',
    accent: 'green',
  },
  {
    title: 'Galactic Problem Solver — NASA',
    description: 'Recognized for problem-solving in a NASA-backed program.',
    icon: 'Rocket',
    accent: 'pink',
  },
  {
    title: 'Full Stack Web Development — Coursera',
    description: 'Completed Full Stack Web Development specialization on Coursera.',
    icon: 'Layers',
    accent: 'cyan',
  },
  {
    title: 'Barclays LifeSkills Programme',
    description: 'Completed the Barclays LifeSkills employability programme.',
    icon: 'GraduationCap',
    accent: 'purple',
  },
  {
    title: 'Prompt Engineering — Infosys Springboard',
    description: 'Completed Prompt Engineering certification on Infosys Springboard.',
    icon: 'MessageSquareCode',
    accent: 'green',
  },
];
