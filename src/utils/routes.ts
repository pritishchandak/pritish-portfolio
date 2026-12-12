import personasJson from "../data/career-personas.json";
import projectsJson from "../data/projects.json";

export interface SiteRoute {
  path: string;
  title: string;
  description: string;
  heading: string;
  body: string[];
  list?: string[];
}

const SITE_NAME = "Pritish Chandak";

const staticRoutes: SiteRoute[] = [
  {
    path: "/",
    title: `${SITE_NAME} | Technology & Product Strategy Leader`,
    description:
      "Explore Pritish Chandak's experience in AI technology product leadership, LLM/RAG platforms, Responsible AI, solution architecture, digital transformation, cloud and platform engineering.",
    heading: "Pritish Chandak — Technology & Product Strategy Leader",
    body: [
      "Approximately 20 years of experience across AI technology product strategy, customer experience, enterprise and solution architecture, LLM/RAG platforms, Responsible AI, cloud and data engineering, and digital transformation.",
    ],
  },
  {
    path: "/about",
    title: `About | ${SITE_NAME}`,
    description: "Professional background, education, certifications and recognition of Pritish Chandak, a technology and product leader.",
    heading: "About Pritish Chandak",
    body: ["Technology and product leader with experience in banking and financial services, manufacturing, automotive and aviation across India, Singapore, Japan and the UK."],
  },
  {
    path: "/career",
    title: `Career Journey | ${SITE_NAME}`,
    description: "Interactive career timeline of Pritish Chandak: John Deere, Bosch, Capgemini, Tata Consultancy Services, Cognizant and BizSol.",
    heading: "Career journey",
    body: ["Filter roles by industry, technology and career perspective."],
  },
  {
    path: "/expertise",
    title: `Expertise | ${SITE_NAME}`,
    description: "Explore expertise in product management, architecture, AI, cloud, platform engineering, integration and technology leadership.",
    heading: "Professional expertise",
    body: ["Ten expertise areas connected to verified roles, projects and achievements."],
  },
  {
    path: "/projects",
    title: `Projects & Achievements | ${SITE_NAME}`,
    description: "Case studies and achievements from Responsible AI, IoT, cloud migration, platform engineering and digital transformation work.",
    heading: "Projects and achievements",
    body: ["Case studies with business challenge, role, solution approach, technologies and impact."],
  },
  {
    path: "/perspectives",
    title: `Career Perspectives | ${SITE_NAME}`,
    description: "Explore Pritish Chandak's experience as an AI technology product leader, solution architect, digital transformation leader or platform engineering leader.",
    heading: "Career perspectives",
    body: ["One master career profile presented through four professional perspectives."],
  },
  {
    path: "/resumes",
    title: `Resume Center | ${SITE_NAME}`,
    description: "Download role-specific resumes or generate a print-ready profile from the master career data.",
    heading: "Resume center",
    body: ["Resumes for AI technology product leadership, solution architecture, digital transformation and platform engineering roles."],
  },
  {
    path: "/contact",
    title: `Contact | ${SITE_NAME}`,
    description: "Contact Pritish Chandak about technology leadership, product, architecture and AI opportunities.",
    heading: "Contact",
    body: ["Reach out for technology leadership, product, architecture or transformation opportunities."],
  },
];

const projectTitles = new Map(projectsJson.map((project) => [project.id, project.title]));

const personaRoutes: SiteRoute[] = personasJson.map((persona) => ({
  path: `/${persona.slug}`,
  title: `${persona.seo.title} | ${SITE_NAME}`,
  description: persona.seo.description,
  heading: persona.label,
  body: [persona.headline, persona.summary, `Target roles: ${persona.targetRoles.join(", ")}.`],
  list: persona.featuredProjectIds.map((id) => projectTitles.get(id) ?? id),
}));

export const siteRoutes: SiteRoute[] = [...staticRoutes, ...personaRoutes];

export const notFoundRoute: SiteRoute = {
  path: "/404",
  title: `Page not found | ${SITE_NAME}`,
  description: "The page you requested could not be found.",
  heading: "Page not found",
  body: ["Use the navigation to explore the portfolio."],
};

export function routeMeta(pathname: string): SiteRoute | undefined {
  const normalized = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  return siteRoutes.find((route) => route.path === normalized);
}
