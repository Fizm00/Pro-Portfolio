export interface NavItem {
  label: string;
  href: string;
}

export interface TextSegment {
  text: string;
  className?: string;
}

export interface FeatureCardData {
  id: string;
  number: string;
  title: string;
  icon: string;
  checklist: string[];
}

export interface WorkCardData {
  id: string;
  index: string;
  variant: "video" | "image" | "stat";
  span: string;
  title?: string;
  description?: string;
  mediaUrl?: string;
  tags?: string[];
  link?: string;
  stat?: { value: string; label: string };
}

export interface TechLogo {
  id: string;
  name: string;
  logoUrl: string;
  row: 1 | 2;
}

export interface SkillCategory {
  id: string;
  label: string;
  skills: string[];
  videoUrl?: string;
}

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  description: string;
  videoUrl: string;
  objectPosition?: string;
}

export interface ExperienceItem {
  id: string;
  index: string;
  role: string;
  company: string;
  period: string;
  isCurrent?: boolean;
  achievements: string[];
  tags: string[];
  videoUrl?: string;
}
