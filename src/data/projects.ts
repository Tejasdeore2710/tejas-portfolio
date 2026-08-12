export interface Project {
  mission: string;
  title: string;
  description: string;
  tech: string[];
  githubUrl: string;
  liveUrl: string;
  accent: 'cyan' | 'purple' | 'green' | 'pink';
}

export const projects: Project[] = [
  {
    mission: '01',
    title: 'REAL-TIME SIGN LANGUAGE TRANSLATOR',
    description:
      'An Android-based application that uses the smartphone camera and machine learning to translate sign language gestures into text and speech in real time.',
    tech: ['Kotlin', 'Android', 'MediaPipe', 'TensorFlow Lite', 'Firebase', 'Google Speech-to-Text API'],
    githubUrl: '#',
    liveUrl: '#',
    accent: 'cyan',
  },
  {
    mission: '02',
    title: 'AI INTERVIEW PLATFORM',
    description:
  'An AI-powered interview preparation platform that enables candidates to practice technical and HR interviews through personalized sessions, resume and job-description analysis, voice-based interaction, and AI-generated feedback.',
    tech: ['React.js', 'Node.js', 'JavaScript', 'OpenAI APIs', 'REST APIs'],
    githubUrl: '#',
    liveUrl: '#',
    accent: 'purple',
  },
  {
    mission: '03',
    title: 'PG FINDER APPLICATION',
    description:
  'A full-stack PG accommodation platform that enables users to discover, search, and manage property listings through a responsive interface backed by REST APIs and MySQL database integration.',
    tech: ['Java', 'Spring Boot', 'Angular', 'MySQL', 'REST APIs', 'HTML', 'CSS', 'Bootstrap'],
    githubUrl: '#',
    liveUrl: '#',
    accent: 'green',
  },
  {
    mission: '04',
    title: 'DIET PLAN APPLICATION',
    description:
  'A full-stack personalized diet planning application that generates diet recommendations based on user requirements, with a responsive frontend and Node.js, Express.js, and MongoDB backend.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB'],
    githubUrl: '#',
    liveUrl: '#',
    accent: 'pink',
  },
  {
    mission: '05',
    title: 'MEETMIND AI',
    description:
      'An AI-powered meeting assistant capable of real-time transcription, summarization and action-item extraction using LLMs.',
    tech: ['React.js', 'Node.js', 'JavaScript', 'Supabase', 'OpenAI APIs', 'REST APIs'],
    githubUrl: '#',
    liveUrl: '#',
    accent: 'cyan',
  },
  {
    mission: '06',
    title: 'PDF CHATBOT',
    description:
      'An AI-powered document chatbot that allows users to interact with uploaded PDF documents using retrieval-augmented conversational AI.',
    tech: ['Python', 'Streamlit', 'LangChain', 'HuggingFace', 'FAISS', 'OpenAI API'],
    githubUrl: '#',
    liveUrl: '#',
    accent: 'purple',
  },
];
