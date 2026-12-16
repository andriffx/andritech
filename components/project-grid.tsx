import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Bot, CodeXml, KeyRound, QrCode } from "lucide-react";
import { type Project } from "@/lib/projects";

const projectIcons = { qr: QrCode, bot: Bot, key: KeyRound, code: CodeXml };

export function ProjectGrid({ projects }: { projects: readonly Project[] }) {
  if (!projects.length) return <p className="notice">No projects have been published yet.</p>;
  return (
    <div className="project-grid">
      {projects.map((project) => {
        const Icon = projectIcons[project.mark];
        return (
          <article className="project-card" key={project.slug}>
            {project.preview ? (
              <Image className="project-preview" {...project.preview} alt={project.preview.alt} unoptimized />
            ) : (
              <div className={`project-mark mark-${project.mark}`} aria-hidden="true"><span /><Icon size={45} strokeWidth={1.35} /><span /></div>
            )}
            <div className="project-body">
              <p className="card-meta">{project.category}</p>
              <h3><Link href={`/projects/${project.slug}`} className="stretched-link">{project.name} <ArrowRight size={17} /></Link></h3>
              <p>{project.description}</p>
              <ul className="tag-list" aria-label="Technologies">{project.technologies.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
          </article>
        );
      })}
    </div>
  );
}
