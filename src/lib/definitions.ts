import type { LucideIcon } from 'lucide-react';

export type NavLink = {
  href: string;
  label: string;
  external?: boolean;
};

export type Service = {
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  icon: LucideIcon;
  imageId: string;
};

export type Project = {
  id: number;
  title: string;
  description: string;
  service: string;
  imageId: string;
  url?: string;
};

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  author: string;
  authorImageId: string;
  date: string;
  imageId: string;
  content: string;
};

export type TeamMember = {
  id: number;
  name: string;
  role: string;
  bio: string;
  imageId: string;
};
