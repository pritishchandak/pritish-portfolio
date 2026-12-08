import { Link } from "react-router-dom";
import { PageHeader, Section } from "../components/layout/Section";

export default function NotFound() {
  return (
    <>
      <PageHeader eyebrow="404" title="Page not found." lead="The page you requested does not exist or has moved." />
      <Section>
        <Link to="/" className="btn btn-solid">Back to home</Link>
      </Section>
    </>
  );
}
