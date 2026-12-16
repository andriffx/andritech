import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";

export default function NotFound() {
  return (
    <div className="shell inner-page">
      <SectionHeading page path="404" title="Page not found" description="The page you’re looking for could not be found." />
      <Link className="button secondary-button" href="/"><ArrowLeft size={16} /> Back to home</Link>
    </div>
  );
}
