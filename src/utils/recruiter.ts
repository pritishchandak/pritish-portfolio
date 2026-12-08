import type { Achievement, Employment, Project, Resume, Skill } from "../types/career";
import {
  achievementsForEmployment,
  completeResume,
  employmentRelevance,
  expertiseById,
  industryById,
  personas,
  projectsForEmployment,
  resolveIds,
  resumeById,
  skillById,
  technologyById,
  employments,
} from "./data";

export interface RecruiterCriteria {
  /** A target job title taken from a career persona's target roles. */
  role?: string;
  industryId?: string;
  expertiseId?: string;
  technologyId?: string;
}

export interface RecruiterMatch {
  employment: Employment;
  reasons: string[];
  competencies: Skill[];
  projects: Project[];
  achievements: Achievement[];
}

export interface RecruiterResult {
  matches: RecruiterMatch[];
  recommendedResume: Resume | undefined;
}

export const personaForRole = (role: string | undefined) =>
  role ? personas.find((persona) => persona.targetRoles.includes(role)) : undefined;

/**
 * Deterministic filtering over structured career data. Every selected criterion must be satisfied.
 * No suitability score is produced; each result lists the evidence that made it relevant.
 */
export function findRelevantExperience(criteria: RecruiterCriteria): RecruiterResult {
  const rolePersona = personaForRole(criteria.role);
  const expertise = criteria.expertiseId ? expertiseById.get(criteria.expertiseId) : undefined;
  const technology = criteria.technologyId ? technologyById.get(criteria.technologyId) : undefined;
  const industry = criteria.industryId ? industryById.get(criteria.industryId) : undefined;

  const matches: RecruiterMatch[] = [];

  for (const employment of employments) {
    const projects = projectsForEmployment(employment.id);
    const reasons: string[] = [];
    let passes = true;

    if (rolePersona) {
      const count = employmentRelevance(employment, rolePersona.expertiseIds);
      if (count > 0) reasons.push(`${count} documented responsibilit${count > 1 ? "ies" : "y"} here align with the ${rolePersona.label} perspective (${criteria.role}).`);
      else passes = false;
    }
    if (industry) {
      if (employment.industryIds.includes(industry.id)) reasons.push(`Delivered in the ${industry.name} industry.`);
      else passes = false;
    }
    if (expertise) {
      const count = employmentRelevance(employment, [expertise.id]);
      if (count > 0) reasons.push(`${count} documented responsibilit${count > 1 ? "ies" : "y"} demonstrate ${expertise.name}.`);
      else passes = false;
    }
    if (technology) {
      const inEmployment = employment.technologyIds.includes(technology.id);
      const inProjects = projects.filter((project) => project.technologyIds.includes(technology.id));
      if (inEmployment || inProjects.length > 0) {
        reasons.push(
          inProjects.length > 0
            ? `${technology.name} was used in ${inProjects.map((project) => project.title).join(", ")}.`
            : `${technology.name} is listed among the technologies used in this role.`,
        );
      } else passes = false;
    }
    if (!passes) continue;
    if (reasons.length === 0) reasons.push("Part of the documented career history (no filters applied).");

    const focusExpertise = [...(rolePersona?.expertiseIds ?? []), ...(expertise ? [expertise.id] : [])];
    const focusSkillIds = new Set([...(rolePersona?.highlightSkillIds ?? []), ...(expertise?.skillIds ?? [])]);
    const roleSkillIds = employment.roles.flatMap((role) => role.skillIds);
    const competencySource = focusSkillIds.size > 0 ? roleSkillIds.filter((id) => focusSkillIds.has(id)) : roleSkillIds.slice(0, 8);

    const relatedProjects = projects.filter((project) => {
      const expertiseOk = focusExpertise.length === 0 || project.expertiseIds.some((id) => focusExpertise.includes(id));
      const techOk = !technology || project.technologyIds.includes(technology.id);
      return expertiseOk && techOk;
    });
    const projectIds = new Set(relatedProjects.map((project) => project.id));
    const relatedAchievements = achievementsForEmployment(employment.id).filter(
      (achievement) => (achievement.projectId ? projectIds.has(achievement.projectId) : focusExpertise.length === 0 || achievement.expertiseIds.some((id) => focusExpertise.includes(id))),
    );

    matches.push({
      employment,
      reasons,
      competencies: resolveIds(skillById, [...new Set(competencySource)]),
      projects: relatedProjects,
      achievements: relatedAchievements,
    });
  }

  return { matches, recommendedResume: recommendResume(criteria) };
}

/** Resume flavour recommended for the selection: the role's persona, else the first persona covering the expertise, else the complete profile. */
export function recommendResume(criteria: RecruiterCriteria): Resume | undefined {
  const rolePersona = personaForRole(criteria.role);
  if (rolePersona) return resumeById.get(rolePersona.resumeId);
  if (criteria.expertiseId) {
    const persona = personas.find((item) => item.expertiseIds.includes(criteria.expertiseId as string));
    if (persona) return resumeById.get(persona.resumeId);
  }
  return completeResume;
}
