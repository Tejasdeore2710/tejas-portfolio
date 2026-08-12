export type SkillLevel =
  | 'CORE'
  | 'WORKING KNOWLEDGE'
  | 'FAMILIAR';

export interface Skill {
  name: string;
  level: SkillLevel;
}

export interface SkillCategory {
  id: string;
  title: string;
  icon: string;
  accent: 'cyan' | 'purple' | 'green' | 'pink';
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    title: 'LANGUAGES',
    icon: 'Code2',
    accent: 'cyan',
    skills: [
      { name: 'Java', level: 'CORE' },
      { name: 'Python', level: 'WORKING KNOWLEDGE' },
      { name: 'JavaScript', level: 'CORE' },
    ],
  },

  {
    id: 'frontend',
    title: 'FRONTEND',
    icon: 'Layout',
    accent: 'purple',
    skills: [
      { name: 'HTML', level: 'CORE' },
      { name: 'CSS', level: 'CORE' },
      { name: 'React.js', level: 'CORE' },
      { name: 'Angular', level: 'WORKING KNOWLEDGE' },
      { name: 'Bootstrap', level: 'CORE' },
      { name: 'Next.js', level: 'FAMILIAR' },
    ],
  },

  {
    id: 'backend',
    title: 'BACKEND',
    icon: 'Server',
    accent: 'green',
    skills: [
      { name: 'Spring Boot', level: 'CORE' },
      { name: 'REST APIs', level: 'CORE' },
      { name: 'Node.js', level: 'WORKING KNOWLEDGE' },
      { name: 'Express.js', level: 'WORKING KNOWLEDGE' },
    ],
  },

  {
    id: 'databases',
    title: 'DATABASES',
    icon: 'Database',
    accent: 'cyan',
    skills: [
      { name: 'MySQL', level: 'CORE' },
      { name: 'MongoDB', level: 'WORKING KNOWLEDGE' },
      { name: 'Supabase', level: 'WORKING KNOWLEDGE' },
    ],
  },

  {
    id: 'ai',
    title: 'AI / GENAI',
    icon: 'BrainCircuit',
    accent: 'purple',
    skills: [
      { name: 'Generative AI', level: 'CORE' },
      { name: 'OpenAI APIs', level: 'CORE' },
      { name: 'AI Agents', level: 'WORKING KNOWLEDGE' },
      { name: 'LangChain', level: 'WORKING KNOWLEDGE' },
      { name: 'HuggingFace', level: 'WORKING KNOWLEDGE' },
      { name: 'MediaPipe', level: 'WORKING KNOWLEDGE' },
      { name: 'TensorFlow', level: 'FAMILIAR' },
    ],
  },

  {
    id: 'tools',
    title: 'TOOLS',
    icon: 'Wrench',
    accent: 'green',
    skills: [
      { name: 'Git', level: 'CORE' },
      { name: 'GitHub', level: 'CORE' },
      { name: 'Postman', level: 'CORE' },
      { name: 'VS Code', level: 'CORE' },
      { name: 'IntelliJ IDEA', level: 'CORE' },
      { name: 'Jira', level: 'WORKING KNOWLEDGE' },
      { name: 'JUnit', level: 'WORKING KNOWLEDGE' },
      { name: 'Docker', level: 'FAMILIAR' },
    ],
  },

  {
    id: 'cloud',
    title: 'CLOUD / OS',
    icon: 'Cloud',
    accent: 'cyan',
    skills: [
      { name: 'AWS', level: 'FAMILIAR' },
      { name: 'Linux', level: 'WORKING KNOWLEDGE' },
      { name: 'Windows', level: 'CORE' },
    ],
  },
];