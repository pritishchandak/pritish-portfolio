import type { Achievement, CareerPersona, Project, Resume, Skill, Technology } from "../../src/types/career";
import {
  achievementById,
  employments,
  expertise,
  personas,
  projects,
  resolveIds,
  resumeById,
  skills,
  technologies,
} from "../../src/utils/data";
import { joinList } from "../../src/utils/format";

export interface TailorAnalysis {
  keywords: string[];
  matchedSkills: Skill[];
  matchedTechnologies: Technology[];
  personaRanking: { persona: CareerPersona; hits: number }[];
  recommendedPersona: CareerPersona | undefined;
  recommendedResume: Resume | undefined;
  projects: Project[];
  achievements: Achievement[];
  gaps: string[];
  summaryDraft: string;
}

/** Competency terms commonly requested in job descriptions that are checked against the verified profile for genuine gaps. */
const GLOSSARY = [
  "terraform", "google cloud", "gcp", "snowflake", "tableau", "power bi", "togaf", "safe", "pmp", "scrum master", "sre",
  "site reliability", "golang", "rust", "c#", ".net", "ios", "swift", "kotlin", "service mesh", "istio", "helm", "argo",
  "datadog", "splunk", "new relic", "prometheus", "grafana", "kubeflow", "hugging face", "pytorch", "tensorflow", "scikit-learn",
  "p&l", "pre-sales", "sap", "servicenow", "workday", "pega", "mulesoft", "airflow", "dbt", "redshift", "bigquery", "elasticsearch",
];

const STOP_WORDS = new Set(
  "the and for with that this from have has will you your our are not but all can their they them its any who what when where which while about into over such more than also out per via able etc may must should would could including include includes experience years year work working team teams role roles strong ability skills knowledge using use used within across both other new help support build building drive driving".split(" "),
);

const escapeRegex = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const containsTerm = (text: string, term: string) => new RegExp(`(^|[^a-z0-9])${escapeRegex(term.toLowerCase())}([^a-z0-9]|$)`).test(text);

const termsFor = (item: { name: string; aliases: string[] }) => [item.name, ...item.aliases].filter((term) => term.length > 1);

export function analyzeJobDescription(jobDescription: string): TailorAnalysis {
  const text = jobDescription.toLowerCase();

  const matchedSkills = skills.filter((skill) => termsFor(skill).some((term) => containsTerm(text, term)));
  const matchedTechnologies = technologies.filter((technology) => termsFor(technology).some((term) => containsTerm(text, term)));
  const matchedSkillIds = new Set(matchedSkills.map((skill) => skill.id));
  const matchedTechIds = new Set(matchedTechnologies.map((technology) => technology.id));

  const personaRanking = personas
    .map((persona) => ({
      persona,
      hits:
        persona.highlightSkillIds.filter((id) => matchedSkillIds.has(id)).length +
        persona.targetRoles.filter((role) => containsTerm(text, role)).length * 2 +
        expertise.filter((area) => persona.expertiseIds.includes(area.id) && containsTerm(text, area.name)).length,
    }))
    .sort((a, b) => b.hits - a.hits);
  const recommendedPersona = personaRanking[0]?.hits ? personaRanking[0].persona : undefined;

  const relevantProjects = projects
    .map((project) => ({
      project,
      hits: project.skillIds.filter((id) => matchedSkillIds.has(id)).length + project.technologyIds.filter((id) => matchedTechIds.has(id)).length,
    }))
    .filter((entry) => entry.hits > 0)
    .sort((a, b) => b.hits - a.hits)
    .slice(0, 5)
    .map((entry) => entry.project);

  const projectIds = new Set(relevantProjects.map((project) => project.id));
  const relevantAchievements = [
    ...resolveIds(achievementById, recommendedPersona?.achievementIds ?? []),
  ].filter((achievement) => !achievement.projectId || projectIds.has(achievement.projectId) || recommendedPersona?.achievementIds.includes(achievement.id));

  const profileCorpus = [
    ...skills.flatMap(termsFor),
    ...technologies.flatMap(termsFor),
    ...employments.flatMap((employment) => employment.responsibilities.map((item) => item.text)),
    ...projects.flatMap((project) => [project.solutionApproach, project.businessChallenge]),
  ].join(" ").toLowerCase();
  const gaps = GLOSSARY.filter((term) => containsTerm(text, term) && !containsTerm(profileCorpus, term));

  const frequency = new Map<string, number>();
  for (const raw of text.match(/[a-z][a-z+#.\-/&]{2,}/g) ?? []) {
    const token = raw.replace(/[.\-/&]+$/, "");
    if (STOP_WORDS.has(token) || token.length < 4) continue;
    frequency.set(token, (frequency.get(token) ?? 0) + 1);
  }
  const keywords = [...frequency.entries()].sort((a, b) => b[1] - a[1]).slice(0, 15).map(([token]) => token);

  const strengths = matchedSkills.slice(0, 6).map((skill) => skill.name.toLowerCase());
  const techs = matchedTechnologies.slice(0, 6).map((technology) => technology.name);
  const summaryDraft = [
    recommendedPersona?.summary ?? "Technology and product leader with approximately 20 years of experience.",
    strengths.length ? `Verified strengths relevant to this role include ${joinList(strengths)}.` : "",
    techs.length ? `Relevant technologies from the career profile: ${joinList(techs)}.` : "",
  ].filter(Boolean).join(" ");

  return {
    keywords,
    matchedSkills,
    matchedTechnologies,
    personaRanking,
    recommendedPersona,
    recommendedResume: recommendedPersona ? resumeById.get(recommendedPersona.resumeId) : undefined,
    projects: relevantProjects,
    achievements: relevantAchievements,
    gaps,
    summaryDraft,
  };
}
