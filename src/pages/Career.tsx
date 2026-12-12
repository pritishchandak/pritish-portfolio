import { PageHeader, Section } from "../components/layout/Section";
import { Timeline } from "../components/career/Timeline";

export default function Career() {
  return (
    <>
      <PageHeader
        eyebrow="Career journey"
        title="Experience built across industries and geographies."
        lead="From Java development to AI Technology Product and Strategy leadership. Filter the timeline by industry, technology or career perspective."
      />
      <Section>
        <Timeline />
      </Section>
    </>
  );
}
