import { ExpertiseExplorer } from "../components/expertise/ExpertiseExplorer";
import { PageHeader, Section } from "../components/layout/Section";

export default function Expertise() {
  return (
    <>
      <PageHeader
        eyebrow="Professional expertise"
        title="A connected expertise for connected challenges."
        lead="Every expertise area links back to documented responsibilities, companies, projects, technologies and achievements. Nothing is claimed that the CV does not support."
      />
      <Section>
        <ExpertiseExplorer />
      </Section>
    </>
  );
}
