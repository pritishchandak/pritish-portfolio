import {
  achievements,
  allIndustriesWorked,
  certifications,
  companyName,
  education,
  employments,
  expertise,
  expertiseById,
  industriesOf,
  person,
  projectsForExpertise,
  resolveIds,
  technologies,
  technologyById,
} from "./data";
import { formatRange, joinList } from "./format";

export interface AssistantReference {
  label: string;
  to: string;
}

export interface AssistantAnswer {
  question: string;
  paragraphs: string[];
  references: AssistantReference[];
  /** false when the verified profile has no information for the question */
  answered: boolean;
}

/**
 * Contract for the assistant. The static implementation below answers from the structured master profile.
 * A real AI backend can be added later by implementing this interface and calling a server-side proxy
 * (never place API keys in frontend code).
 */
export interface AssistantBackend {
  ask(question: string): Promise<AssistantAnswer>;
}

export const suggestedQuestions = [
  "What is Pritish's enterprise architecture experience?",
  "What industries has he worked in?",
  "What AI experience does he have?",
  "What product leadership experience does he have?",
  "What cloud technologies has he used?",
  "What experience is relevant to a Director role?",
];

const projectRef = (id: string, title: string): AssistantReference => ({ label: title, to: `/projects#project-${id}` });

function expertiseAnswer(expertiseId: string, question: string): AssistantAnswer {
  const area = expertiseById.get(expertiseId);
  if (!area) return notFound(question);

  const evidence = employments
    .map((employment) => ({
      employment,
      items: employment.responsibilities.filter((responsibility) => responsibility.expertiseIds.includes(expertiseId)),
    }))
    .filter((entry) => entry.items.length > 0);

  const paragraphs = [`${area.description}`];
  for (const { employment, items } of evidence.slice(0, 3)) {
    paragraphs.push(`${companyName(employment)} (${formatRange(employment.startDate, employment.endDate)}): ${items[0].text}`);
  }
  const related = projectsForExpertise(expertiseId).slice(0, 4);
  return {
    question,
    paragraphs,
    references: [
      ...related.map((project) => projectRef(project.id, project.title)),
      { label: `More on ${area.name}`, to: "/expertise" },
    ],
    answered: true,
  };
}

function notFound(question: string): AssistantAnswer {
  return {
    question,
    paragraphs: [
      "I don't have verified information on that in Pritish's career profile, so I won't guess.",
      "You can ask about architecture, product management, AI, cloud technologies, industries, certifications, education, achievements or leadership, or contact Pritish directly.",
    ],
    references: [{ label: "Contact Pritish", to: "/contact" }],
    answered: false,
  };
}

export function answerStatically(question: string): AssistantAnswer {
  const q = question.toLowerCase();

  if (/director|head of|vp\b|senior leadership|executive|leadership role/.test(q)) {
    const leadership = achievements.filter((a) => a.type === "leadership" || a.type === "governance");
    return {
      question,
      paragraphs: [
        "Director-level scope is evidenced by the following documented experience. Pritish's documented title at John Deere is Deputy General Manager; no Director title is claimed.",
        ...leadership.map((a) => `${a.title}: ${a.description}`),
        "Other documented leadership includes leading onsite-offshore teams in Singapore, Japan and the UK, providing input on technology cost and operating budgets, and mentoring engineering teams.",
      ],
      references: [{ label: "Digital transformation perspective", to: "/digital-transformation" }, { label: "Career journey", to: "/career" }],
      answered: true,
    };
  }
  if (/industr|sector|domain|vertical/.test(q)) {
    const lines = employments.map((e) => `${companyName(e)}: ${joinList(industriesOf(e))}.`);
    return {
      question,
      paragraphs: [`Documented industries: ${joinList(allIndustriesWorked())}.`, ...lines],
      references: [{ label: "Career journey", to: "/career" }],
      answered: true,
    };
  }
  if (/certif|credential|licen[cs]e/.test(q)) {
    return {
      question,
      paragraphs: [joinList(certifications.filter((c) => c.type === "certification").map((c) => c.name)) + ".", `Additional training and languages: ${joinList(certifications.filter((c) => c.type !== "certification").map((c) => c.name))}.`],
      references: [{ label: "About", to: "/about" }],
      answered: true,
    };
  }
  if (/educat|degree|university|college|study|studied/.test(q)) {
    return {
      question,
      paragraphs: education.map((e) => `${e.credential}, ${e.institution} (${e.year}, ${e.grade}).`),
      references: [{ label: "About", to: "/about" }],
      answered: true,
    };
  }
  if (/award|achiev|recogni|accomplish/.test(q)) {
    return {
      question,
      paragraphs: achievements.slice(0, 8).map((a) => `${a.title}: ${a.description}`),
      references: [{ label: "All achievements", to: "/projects" }],
      answered: true,
    };
  }
  if (/where|location|based|relocat|country/.test(q)) {
    return {
      question,
      paragraphs: [`Pritish is based in ${person.location}. He has worked onsite in Singapore, Japan and the United Kingdom.`],
      references: [{ label: "Contact", to: "/contact" }],
      answered: true,
    };
  }
  if (/contact|email|\breach\b|\bhire\b|available/.test(q)) {
    return {
      question,
      paragraphs: [`Email Pritish at ${person.email}.`],
      references: [{ label: "Contact", to: "/contact" }],
      answered: true,
    };
  }
  if (/cloud|azure|aws|pcf|databricks|multi-cloud/.test(q)) {
    const cloud = technologies.filter((t) => ["cloud", "data"].includes(t.category) && ["azure", "aws", "pcf", "databricks", "spark", "kafka"].includes(t.id));
    const answer = expertiseAnswer("cloud-architecture", question);
    answer.paragraphs.unshift(`Cloud and data technologies in the career profile: ${joinList(cloud.map((t) => t.name))}. Certifications include Azure Associate Solution Architect, Azure Data Engineer Associate and AWS Certified Solutions Architect.`);
    return answer;
  }
  if (/technolog|tech stack|\btools?\b|language|framework|skill/.test(q)) {
    const featured = resolveIds(technologyById, ["azure", "aws", "databricks", "python", "java", "react", "angular", "kafka", "docker", "kubernetes", "neo4j", "azure-openai", "aws-bedrock"]);
    return {
      question,
      paragraphs: [`Technologies used across roles and projects include ${joinList(featured.map((t) => t.name))}.`],
      references: [{ label: "Expertise explorer", to: "/expertise" }],
      answered: true,
    };
  }
  if (/enterprise architect|architecture governance|reference architecture/.test(q)) return expertiseAnswer("enterprise-architecture", question);
  if (/product|roadmap|prd/.test(q)) return expertiseAnswer("product-management", question);
  if (/\bai\b|artificial|llm|genai|generative|responsible|agentic|\brag\b|machine learning|\bml\b/.test(q)) return expertiseAnswer("artificial-intelligence", question);
  if (/platform|developer experience|devops|ci\/cd/.test(q)) return expertiseAnswer("platform-engineering", question);
  if (/\bapi|integration|event/.test(q)) return expertiseAnswer("api-integration", question);
  if (/transformation|modernis|moderniz|migration/.test(q)) return expertiseAnswer("digital-transformation", question);
  if (/solution|microservice|architect/.test(q)) return expertiseAnswer("solution-architecture", question);
  if (/lead|team|manage|mentor/.test(q)) return expertiseAnswer("technology-leadership", question);

  const named = expertise.find((area) => q.includes(area.name.toLowerCase()));
  return named ? expertiseAnswer(named.id, question) : notFound(question);
}

export const staticAssistant: AssistantBackend = {
  ask: async (question) => answerStatically(question),
};
