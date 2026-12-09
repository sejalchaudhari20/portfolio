/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Skill {
  name: string;
  category: 'frontend' | 'backend' | 'tools' | 'frameworks';
  rating?: number; // 1-5 or percentage for visual representation
  icon?: string; // name of lucide-react icon
}

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  tags: string[];
  role: string;
  highlights: string[];
  demoUrl?: string;
  githubUrl?: string;
  featured: boolean;
  category: 'Enterprise' | 'Web Apps' | 'CMS / WordPress' | 'CMS / Wix' | 'UI / UX Design';
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  location: string;
  duration: string; // e.g., "2021 - Present"
  description: string[];
  skillsUsed: string[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: string;
}

export interface ContactMessage {
  name: string;
  email: string;
  subject: string;
  message: string;
  timestamp: string;
}
