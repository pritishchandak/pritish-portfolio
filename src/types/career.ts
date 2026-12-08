export type SourceId = string;

export interface SourceDocument {
  id: SourceId;
  file: string;
  description: string;
}

export interface Person {
  id: string;
  name: string;
  displayName: string;
  headline: string;
  tagline: string;
  yearsOfExperience: string;
  location: string;
  email: string;
  links: { linkedin?: string; github?: string };
  photo: string;
  summary: string;
  valueProposition: string;
  sources: SourceId[];
}

export interface Industry {
  id: string;
  name: string;
}

export interface Company {
  id: string;
  name: string;
  unit?: string;
  sources: SourceId[];
}

export interface Role {
  id: string;
  title: string;
  focus?: string;
  skillIds: string[];
}

export interface Responsibility {
  text: string;
  expertiseIds: string[];
}

export interface Employment {
  id: string;
  companyId: string;
  roles: Role[];
  location: string;
  /** Country ids (see master-profile countries) where this employment was delivered */
  countryIds: string[];
  /** ISO year-month, e.g. "2022-01" */
  startDate: string;
  endDate: string | null;
  industryIds: string[];
  summary: string;
  responsibilities: Responsibility[];
  technologyIds: string[];
  businessImpact: string[];
  sources: SourceId[];
}

export type SkillCategory = "product" | "architecture" | "ai" | "cloud-data" | "engineering" | "leadership";

export interface Skill {
  id: string;
  name: string;
  category: SkillCategory;
  aliases: string[];
}

export interface Technology {
  id: string;
  name: string;
  category: string;
  aliases: string[];
  /** Path inside public/ */
  logo?: string;
}

export interface Organization {
  id: string;
  name: string;
  /** Path inside public/. Organizations without a logo are shown as a text wordmark. */
  logo?: string;
  /** True when the logo already contains the organization's name, so no caption is needed. */
  wordmark?: boolean;
  /** Employer through which a client engagement was delivered */
  via?: string;
  sources: SourceId[];
}

export interface Domain {
  id: string;
  name: string;
  shortName: string;
  industryId: string;
  organizationIds: string[];
}

export interface Country {
  id: string;
  name: string;
  region: string;
  highlights: string[];
  sources: SourceId[];
}

export interface Project {
  id: string;
  title: string;
  employmentId: string;
  organization: string;
  expertiseIds: string[];
  skillIds: string[];
  technologyIds: string[];
  businessChallenge: string;
  myRole: string;
  solutionApproach: string;
  /** null means the information has not been documented yet */
  businessImpact: string | null;
  lessonsLearned: string | null;
  sources: SourceId[];
}

export type AchievementType = "delivery" | "governance" | "leadership" | "recognition" | "community";

export interface Achievement {
  id: string;
  title: string;
  description: string;
  type: AchievementType;
  employmentId: string | null;
  projectId: string | null;
  expertiseIds: string[];
  skillIds: string[];
  sources: SourceId[];
}

export interface Certification {
  id: string;
  name: string;
  issuer?: string;
  /** Path inside public/ */
  logo?: string;
  type: "certification" | "training" | "language";
  year: number | null;
  sources: SourceId[];
}

export interface Education {
  id: string;
  credential: string;
  institution: string;
  year: number;
  grade: string;
  sources: SourceId[];
}

export interface Expertise {
  id: string;
  name: string;
  icon: string;
  description: string;
  skillIds: string[];
  technologyIds: string[];
}

export interface CareerPersona {
  id: string;
  slug: string;
  label: string;
  shortLabel: string;
  icon: string;
  headline: string;
  summary: string;
  targetRoles: string[];
  expertiseIds: string[];
  highlightSkillIds: string[];
  featuredProjectIds: string[];
  achievementIds: string[];
  resumeId: string;
  seo: { title: string; description: string };
}

export interface Resume {
  id: string;
  personaId: string | null;
  title: string;
  description: string;
  /** File name inside public/resumes/ */
  file: string;
}

export interface MasterProfile {
  sources: SourceDocument[];
  person: Person;
  industries: Industry[];
  countries: Country[];
  organizations: Organization[];
  domains: Domain[];
  companies: Company[];
  education: Education[];
  certifications: Certification[];
}
