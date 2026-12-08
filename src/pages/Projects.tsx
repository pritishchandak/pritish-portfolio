import { PageHeader, Section } from "../components/layout/Section";
import { AchievementGrid } from "../components/projects/AchievementGrid";
import { ProjectList } from "../components/projects/ProjectList";

export default function Projects() {
  return (
    <>
      <PageHeader
        eyebrow="Projects & achievements"
        title="Work that connects architecture to outcomes."
        lead="Case studies drawn from the verified CVs. Impact is described as documented; where a metric or lesson is not yet available, it is clearly marked for enrichment."
      />
      <Section id="projects">
        <ProjectList />
      </Section>
      <Section id="achievements" eyebrow="Achievements" title="Delivery, governance, leadership and recognition." alt>
        <AchievementGrid />
      </Section>
    </>
  );
}
