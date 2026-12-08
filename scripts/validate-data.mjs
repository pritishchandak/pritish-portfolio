import { readFileSync, readdirSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (name) => JSON.parse(readFileSync(join(root, "src", "data", name), "utf8"));

const master = read("master-profile.json");
const { skills, technologies } = read("skills.json");
const employments = read("experience.json");
const projects = read("projects.json");
const achievements = read("achievements.json");
const personas = read("career-personas.json");
const expertise = read("expertise.json");
const resumes = read("resumes.json");

const errors = [];
const ids = (items) => new Set(items.map((item) => item.id));

function unique(label, items) {
  const seen = new Set();
  for (const item of items) {
    if (seen.has(item.id)) errors.push(`${label}: duplicate id "${item.id}"`);
    seen.add(item.id);
  }
}

function check(label, owner, field, values, valid) {
  for (const value of values ?? []) {
    if (!valid.has(value)) errors.push(`${label} "${owner}": unknown ${field} "${value}"`);
  }
}

const sourceIds = ids(master.sources);
const skillIds = ids(skills);
const techIds = ids(technologies);
const industryIds = ids(master.industries);
const countryIds = ids(master.countries);
const companyIds = ids(master.companies);
const employmentIds = ids(employments);
const projectIds = ids(projects);
const achievementIds = ids(achievements);
const expertiseIds = ids(expertise);
const personaIds = ids(personas);
const resumeIds = ids(resumes);

for (const [label, items] of Object.entries({ skills, technologies, employments, projects, achievements, personas, expertise, resumes, companies: master.companies })) {
  unique(label, items);
}

for (const e of employments) {
  check("employment", e.id, "countryId", e.countryIds, countryIds);
  check("employment", e.id, "companyId", [e.companyId], companyIds);
  check("employment", e.id, "industryId", e.industryIds, industryIds);
  check("employment", e.id, "technologyId", e.technologyIds, techIds);
  check("employment", e.id, "source", e.sources, sourceIds);
  for (const role of e.roles) check("role", role.id, "skillId", role.skillIds, skillIds);
  for (const r of e.responsibilities) check("responsibility", e.id, "expertiseId", r.expertiseIds, expertiseIds);
}
for (const p of projects) {
  check("project", p.id, "employmentId", [p.employmentId], employmentIds);
  check("project", p.id, "expertiseId", p.expertiseIds, expertiseIds);
  check("project", p.id, "skillId", p.skillIds, skillIds);
  check("project", p.id, "technologyId", p.technologyIds, techIds);
  check("project", p.id, "source", p.sources, sourceIds);
}
for (const a of achievements) {
  if (a.employmentId) check("achievement", a.id, "employmentId", [a.employmentId], employmentIds);
  if (a.projectId) check("achievement", a.id, "projectId", [a.projectId], projectIds);
  check("achievement", a.id, "expertiseId", a.expertiseIds, expertiseIds);
  check("achievement", a.id, "skillId", a.skillIds, skillIds);
  check("achievement", a.id, "source", a.sources, sourceIds);
}
for (const x of expertise) {
  check("expertise", x.id, "skillId", x.skillIds, skillIds);
  check("expertise", x.id, "technologyId", x.technologyIds, techIds);
}
for (const p of personas) {
  check("persona", p.id, "expertiseId", p.expertiseIds, expertiseIds);
  check("persona", p.id, "skillId", p.highlightSkillIds, skillIds);
  check("persona", p.id, "projectId", p.featuredProjectIds, projectIds);
  check("persona", p.id, "achievementId", p.achievementIds, achievementIds);
  check("persona", p.id, "resumeId", [p.resumeId], resumeIds);
}
for (const r of resumes) {
  if (r.personaId) check("resume", r.id, "personaId", [r.personaId], personaIds);
}
for (const c of master.companies) check("company", c.id, "source", c.sources, sourceIds);
const organizationIds = ids(master.organizations);
for (const o of master.organizations) check("organization", o.id, "source", o.sources, sourceIds);
for (const d of master.domains) {
  check("domain", d.id, "industryId", [d.industryId], industryIds);
  check("domain", d.id, "organizationId", d.organizationIds, organizationIds);
}
for (const item of [...master.certifications, ...technologies, ...master.organizations]) {
  if (item.logo && !existsSync(join(root, "public", item.logo))) errors.push(`${item.id}: logo file public/${item.logo} not found`);
}
if (personas.length < 1) errors.push("At least one persona is required");

const resumeDir = join(root, "public", "resumes");
const present = existsSync(resumeDir) ? new Set(readdirSync(resumeDir)) : new Set();
const available = resumes.filter((r) => present.has(r.file));
const missing = resumes.filter((r) => !present.has(r.file));

if (errors.length) {
  console.error(`Data validation failed with ${errors.length} error(s):`);
  for (const error of errors) console.error(`  - ${error}`);
  process.exit(1);
}

console.log(`Data validation passed: ${employments.length} employments, ${projects.length} projects, ${achievements.length} achievements, ${skills.length} skills, ${technologies.length} technologies, ${personas.length} personas.`);
console.log(`Resume PDFs available: ${available.length}/${resumes.length}.`);
for (const r of missing) console.log(`  (coming soon) public/resumes/${r.file}`);
