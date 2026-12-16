import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Github } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { getProject } from "@/lib/project-store";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) return {};

  return {
    title: project.name,
    description: project.description,
    alternates: { canonical: `/projects/${slug}` },
    openGraph: { title: project.name, description: project.description, type: "article" },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) notFound();

  return (
    <div className="shell inner-page">
      <Link className="text-link back-link" href="/projects"><ArrowLeft size={16} /> All projects</Link>
      <SectionHeading page path={`projects/${project.slug}`} title={project.name} description={project.description} />
      {project.preview && <Image className="case-preview" {...project.preview} alt={project.preview.alt} unoptimized />}
      <div className="case-layout">
        <div className="case-body">
          {project.caseStudy.map(({ title, text }) => <section key={title}><h2>{title}</h2><p>{text}</p></section>)}
          {project.images.slice(1).map(({ id, src, alt, width, height }) => (
            <Image key={id} className="case-preview" src={src} alt={alt} width={width} height={height} unoptimized />
          ))}
        </div>
        <aside className="case-meta" aria-label="Project details">
          <dl>
            <div><dt>Category</dt><dd>{project.category}</dd></div>
            {project.role && <div><dt>Role</dt><dd>{project.role}</dd></div>}
            {project.status && <div><dt>Status</dt><dd>{project.status}</dd></div>}
            {project.technologies.length > 0 && <div><dt>Technologies</dt><dd><ul className="tag-list">{project.technologies.map((item) => <li key={item}>{item}</li>)}</ul></dd></div>}
          </dl>
          {project.repository && <a className="text-link" href={project.repository}><Github size={17} /> View repository <ArrowUpRight size={15} /></a>}
          {project.website && <a className="text-link" href={project.website}>Visit website <ArrowUpRight size={15} /></a>}
        </aside>
      </div>
    </div>
  );
}
