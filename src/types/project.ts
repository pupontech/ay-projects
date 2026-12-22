export interface Project {
  name: string;
  description: string;
  url: string;
  language: string;
  fork: boolean;
  topics?: string[];
}

export interface Category {
  id: string;
  label: string;
  blurb: string;
  projects: string[];
}

export interface ProjectGroup {
  id: string;
  label: string;
  blurb: string;
  items: Project[];
}
