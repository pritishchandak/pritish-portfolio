import masterProfileJson from "../data/master-profile.json";
import experienceJson from "../data/experience.json";
import skillsJson from "../data/skills.json";
import projectsJson from "../data/projects.json";
import achievementsJson from "../data/achievements.json";
import personasJson from "../data/career-personas.json";
import expertiseJson from "../data/expertise.json";
import resumesJson from "../data/resumes.json";
import type {
  Achievement,
  CareerPersona,
  Employment,
  Expertise,
  MasterProfile,
  Project,
  Resume,
  Responsibility,
  Skill,
  Technology,
} from "../types/career";

export const masterProfile = masterProfileJson as unknown as MasterProfile;
export const person = masterProfile.person;
export const industries = masterProfile.industries;
export const countries = masterProfile.countries;
export const organizations = masterProfile.organizations;
export const domains = masterProfile.domains;
export const companies = masterProfile.companies;
export const education = masterProfile.education;
export const certifications = masterProfile.certifications;

/** Newest first. */
export const employments = [...(experienceJson as unknown as Employment[])].sort((a, b) => b.startDate.localeCompare(a.startDate));
export const skills = skillsJson.skills as unknown as Skill[];
export const technologies = skillsJson.technologies as unknown as Technology[];
export const projects = projectsJson as unknown as Project[];
export const achievements = achievementsJson as unknown as Achievement[];
export const personas = personasJson as unknown as CareerPersona[];
export const expertise = expertiseJson as unknown as Expertise[];
export const resumes = resumesJson as unknown as Resume[];

const index = <T extends { id: string }>(items: T[]) => new Map(items.map((item) => [item.id, item]));

export const companyById = index(companies);
export const industryById = index(industries);
export const countryById = index(countries);
export const organizationById = index(organizations);
export const employmentById = index(employments);
export const skillById = index(skills);
export const technologyById = index(technologies);
export const projectById = index(projects);
export const achievementById = index(achievements);
export const personaById = index(personas);
export const expertiseById = index(expertise);
export const resumeById = index(resumes);

export function resolveIds<T>(map: Map<string, T>, ids: string[]): T[] {
  return ids.map((id) => map.get(id)).filter((item): item is T => item !== undefined);
}

export const companyName = (employment: Employment) => companyById.get(employment.companyId)?.name ?? employment.companyId;
export const primaryRole = (employment: Employment) => employment.roles[0];

/** Responsibilities of an employment tagged with at least one of the given expertise ids. */
export function relevantResponsibilities(employment: Employment, expertiseIds: string[]): Responsibility[] {
  return employment.responsibilities.filter((item) => item.expertiseIds.some((id) => expertiseIds.includes(id)));
}

export const employmentRelevance = (employment: Employment, expertiseIds: string[]) =>
  relevantResponsibilities(employment, expertiseIds).length;

/** Employments relevant to a persona, ordered chronologically (newest first). */
export function employmentsForPersona(persona: CareerPersona): Employment[] {
  return employments.filter((employment) => employmentRelevance(employment, persona.expertiseIds) > 0);
}

export const projectsForEmployment = (employmentId: string) => projects.filter((project) => project.employmentId === employmentId);

export function achievementsForEmployment(employmentId: string): Achievement[] {
  return achievements.filter((achievement) => achievement.employmentId === employmentId);
}

export const achievementsForProject = (projectId: string) => achievements.filter((achievement) => achievement.projectId === projectId);

export function projectsForExpertise(expertiseId: string): Project[] {
  return projects.filter((project) => project.expertiseIds.includes(expertiseId));
}

export function achievementsForExpertise(expertiseId: string): Achievement[] {
  return achievements.filter((achievement) => achievement.expertiseIds.includes(expertiseId));
}

/** Persona highlight skills first (in persona order), followed by all remaining skills. */
export function orderedSkills(persona: CareerPersona): { highlighted: Skill[]; others: Skill[] } {
  const highlighted = resolveIds(skillById, persona.highlightSkillIds);
  const highlightedIds = new Set(persona.highlightSkillIds);
  return { highlighted, others: skills.filter((skill) => !highlightedIds.has(skill.id)) };
}

export function resumeForPersona(persona: CareerPersona): Resume | undefined {
  return resumeById.get(persona.resumeId);
}

export const completeResume = resumes.find((resume) => resume.personaId === null);

export function personaForResume(resume: Resume): CareerPersona | undefined {
  return resume.personaId ? personaById.get(resume.personaId) : undefined;
}

export function personaBySlug(slug: string | undefined): CareerPersona | undefined {
  return personas.find((persona) => persona.slug === slug);
}

export function industriesOf(employment: Employment): string[] {
  return resolveIds(industryById, employment.industryIds).map((industry) => industry.name);
}

export function allIndustriesWorked(): string[] {
  const ids = new Set(employments.flatMap((employment) => employment.industryIds));
  return industries.filter((industry) => ids.has(industry.id)).map((industry) => industry.name);
}

/** Technologies used in employments or projects, de-duplicated. */
export function technologiesInUse(): Technology[] {
  const ids = new Set([...employments.flatMap((e) => e.technologyIds), ...projects.flatMap((p) => p.technologyIds)]);
  return technologies.filter((technology) => ids.has(technology.id)).sort((a, b) => a.name.localeCompare(b.name));
}

/** Countries, regions and cloud platforms covered by the career history. */
export function globalReach() {
  const countryIds = new Set(employments.flatMap((employment) => employment.countryIds));
  const visited = countries.filter((country) => countryIds.has(country.id));
  const cloudIds = new Set(employments.flatMap((employment) => employment.technologyIds));
  const cloud = technologies.filter((technology) => technology.category === "cloud" && cloudIds.has(technology.id));
  return {
    countries: visited,
    regions: [...new Set(visited.map((country) => country.region))],
    cloud,
  };
}
