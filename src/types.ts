import { LucideIcon } from 'lucide-react';

export interface NavItem {
  label: string;
  path: string;
}

export interface ServiceItem {
  title: string;
  description: string;
  icon: LucideIcon;
  details: string[];
}

export interface Testimonial {
  name: string;
  text: string;
  rating: number;
  date: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface ChatNode {
  id: string;
  message: string;
  options?: {
    label: string;
    nextId: string;
    action?: string;
  }[];
  input?: {
    type: 'text' | 'tel' | 'email';
    placeholder: string;
    nextId: string;
    key: string;
  };
}

export interface AppointmentData {
  id: string;
  firstName: string;
  lastName: string;
  email?: string;
  phone: string;
  service: string;
  reason: string;
  date: string;
  time: string;
  location: string;
  createdAt: string;
}
