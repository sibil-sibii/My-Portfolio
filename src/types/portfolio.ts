export type ProjectCategory = 'Manual Testing' | 'Automation Testing';

export type ProjectIllustrationVariant =
  | 'obs'
  | 'saucedemo'
  | 'selenium-framework'
  | 'selenium-practice'
  | 'playwright-orangehrm'
  | 'playwright-practice';

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  shortDescription: string;
  technologies: string[];
  highlights: string[];
  /** Genuine public GitHub repository URL. */
  githubUrl?: string;
  /** Repository slug for display in UI cards. */
  repoName?: string;
  /** Path under /projects/ if an actual screenshot is later added. */
  screenshotPath?: string;
  illustrationVariant: ProjectIllustrationVariant;
  scopeLabel: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  accent: 'blue' | 'purple' | 'indigo' | 'cyan' | 'violet';
  skills: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  duration: string;
  summary: string;
  highlights: string[];
  certificatePath?: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  duration: string;
  score: string;
  notes?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  location: string;
  duration: string;
  courseLength: string;
  description: string;
  certificatePath?: string;
}
