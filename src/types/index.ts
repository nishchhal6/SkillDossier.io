export interface Mentor {
  id: string;
  name: string;
  title: string;
  company: string;
  rating: number;
  menteeCount: number;
  avatar: string;
  skills: string[];
  bio: string;
  experience: Experience[];
  availability: boolean;
}

export interface Experience {
  title: string;
  company: string;
  duration: string;
  description: string;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  icon: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string;
  students: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  skills: string[];
}