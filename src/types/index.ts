export interface ProjectMetric {
  label: string;
  value: string;
}

export interface Project {
  id: number;
  title: string;
  description: string;
  category: string;
  tags: string[];
  image: string;
  github: string;
  live: string;
  featured: number;
  order_index: number;
  created_at: string;
  updated_at: string;
  slug?: string;
  summary?: string;
  problem?: string;
  architecture?: string;
  decisions?: string;
  results?: string;
  role?: string;
  timeline?: string;
  metrics?: ProjectMetric[];
  gallery?: string[];
  video?: string;
  contextLabel?: string;
  context?: string;
}

export interface Skill {
  title: string;
  category: string;
  level: number;
  color: string;
}

export interface SiteInfo {
  about_text?: string;
  about_secondary?: string;
  hero_description?: string;
  hero_phrases?: string[];
  stats_years?: string;
  stats_projects?: string;
  stats_dedication?: string;
  skills?: Skill[];
  github_url?: string;
  linkedin_url?: string;
  public_email?: string;
  site_url?: string;
  location?: string;
  availability?: string;
  resume_path?: string;
  resume_data?: ResumeData;
  resume_data_en?: ResumeData;
  hero_eyebrow?: string;
  hero_cta_projects?: string;
  hero_cta_resume?: string;
  proof_project_count?: string;
  proof_sold_count?: string;
  proof_project_label?: string;
  proof_project_value?: string;
  proof_stack?: string;
  proof_education?: string;
  manifesto_title?: string;
  manifesto_description?: string;
  services_intro?: string;
  services_footer?: string;
  proof_feature?: string;
  proof_sold_label?: string;
  about_facts?: string[];
  about_offers?: string[];
  services?: ServicePackage[];
}

export interface ServicePackage {
  id: string;
  title: string;
  price: string;
  unit: string;
  delivery: string;
  summary: string;
  includes: string[];
  tag?: string;
}

export interface AboutData {
  about_text: string;
  about_secondary: string;
}

export interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  description: string;
  homepage: string;
  html_url: string;
  language: string | null;
  topics: string[];
  stargazers_count: number;
  forks_count: number;
  open_issues_count: number;
  created_at: string;
  updated_at: string;
  pushed_at: string;
  default_branch: string;
  archived: boolean;
  fork: boolean;
  image: string;
}

export interface ResumeData {
  name: string;
  title: string;
  targetRole?: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  github: string;
  site?: string;
  summary: string;
  experiences: Experience[];
  education: Education[];
  skills: ResumeSkill[];
  projects: ResumeProject[];
  languages: Language[];
  certifications: Certification[];
  updatedAt?: string;
}

export interface Experience {
  role: string;
  company: string;
  startDate: string;
  endDate: string;
  location: string;
  description: string;
}

export interface Education {
  degree: string;
  institution: string;
  startDate: string;
  endDate: string;
  description: string;
}

export interface ResumeSkill {
  name: string;
  category: string;
}

export interface ResumeProject {
  name: string;
  description: string;
  tech: string;
  link: string;
}

export interface Language {
  name: string;
  level: string;
}

export interface Certification {
  name: string;
  issuer: string;
  date: string;
}
