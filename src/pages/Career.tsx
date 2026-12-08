import { PageHeader, Section } from "../components/layout/Section";
import { Timeline } from "../components/career/Timeline";

export default function Career() {
  return (
    <>
      <PageHeader
        eyebrow="Career journey"
        title="Experience built across industries and geographies."
        lead="From Java development to AI product and architecture leadership. Filter the timeline by industry, technology or career perspective."
      />
      <Section>
        <Timeline />
      </Section>
    </>
  );
}
