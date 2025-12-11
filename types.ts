import { LucideIcon } from 'lucide-react';

export interface NavItem {
  label: string;
  href: string;
}

export interface Service {
  icon: LucideIcon;
  title: string;
  description: string;
}

export interface WorkStep {
  icon: LucideIcon;
  title: string;
  description: string;
}

export interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
}

export interface ContactInfo {
  icon: LucideIcon;
  text: string;
  href?: string;
  label: string;
}