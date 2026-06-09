export interface Profile {
  name: string;
  englishName: string;
  role: string;
  bio: string;
  detailedBio: string;
  email: string;
  github: string;
  blog: string;
  location: string;
  statusText: string;
  avatarEmoji: string;
  accentColor: string;
}

export interface Skill {
  id: string;
  name: string;
  level: number; // 0 to 100
  category: 'Frontend' | 'Backend' | 'DevOps & Cloud' | 'Collaboration & Tools';
  description?: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  description: string;
  achievements: string[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  role: string;
  period: string;
  tags: string[];
  link?: string;
  github?: string;
  details: string[];
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  icon?: string;
}

export interface GuestbookEntry {
  id: string;
  name: string;
  emoji: string;
  message: string;
  createdAt: string;
}
