import { Download, Hourglass } from "lucide-react";
import { Link } from "react-router-dom";
import type { Resume } from "../../types/career";
import { isResumeAvailable, resumeUrl } from "../../utils/assets";

interface ResumeButtonProps {
  resume: Resume | undefined;
  label?: string;
  variant?: "primary" | "outline-navy" | "solid";
}

const variants = { primary: "btn btn-primary", "outline-navy": "btn btn-outline-navy", solid: "btn btn-solid" } as const;

/** Download link when the PDF exists in public/resumes; otherwise a clear "coming soon" state (never a broken link). */
export function ResumeButton({ resume, label = "Download resume", variant = "primary" }: ResumeButtonProps) {
  if (resume && isResumeAvailable(resume.file)) {
    return (
      <a className={variants[variant]} href={resumeUrl(resume.file)} download>
        <Download size={16} aria-hidden="true" /> {label}
      </a>
    );
  }
  return (
    <Link className={`${variants[variant]} opacity-90`} to="/resumes" title="This PDF has not been published yet">
      <Hourglass size={16} aria-hidden="true" /> Resume coming soon
    </Link>
  );
}
