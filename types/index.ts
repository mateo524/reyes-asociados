export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export interface PracticeArea {
  id: string;
  title: string;
  slug: string;
  description: string;
  icon: string;
  color: string;
  problems: string[];
  solutions: string[];
  benefits: string[];
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  specialties: string[];
  image?: string;
  linkedin?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company?: string;
  content: string;
  rating: number;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content?: string;
  category: string;
  date: string;
  author: string;
  image?: string;
  featured?: boolean;
}

export interface Stat {
  value: string;
  label: string;
  description?: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  area?: string;
}
