import Link from "next/link";
import { ArrowRight, ArrowUpRight, CodeXml, Github, Network, Radio, Server, Terminal, Workflow } from "lucide-react";
import { site } from "@/lib/site";
import { SectionHeading } from "./section-heading";
import { GitHubPanel } from "./github-panel";
import { Topology } from "./terminal";

const skillGroups = [
  { name: "Network & Infrastructure", icon: Network, skills: ["Linux", "Networking", "VPNs", "Cloudflare", "Tailscale", "WireGuard"] },
  { name: "Virtualization & Containers", icon: Server, skills: ["Proxmox VE", "Docker", "Podman", "Self-hosting"] },
  { name: "Reverse Proxy & Gateway", icon: Radio, skills: ["Nginx", "Traefik", "Caddy", "TLS"] },
  { name: "Automation & DevOps", icon: Workflow, skills: ["Bash", "Python", "Git", "GitHub Actions", "REST APIs", "Telegram Bots"] },
  { name: "Software Development", icon: CodeXml, skills: ["TypeScript", "JavaScript", "React", "Next.js", "Tailwind CSS", "shadcn/ui"] },
  { name: "Database & Storage", icon: Server, skills: ["TrueNAS", "MySQL", "PostgreSQL", "Redis"] },
];

const approaches = [
  { icon: Network, title: "Network architecture", text: "Plan service boundaries, paths, and dependencies, with clear points for troubleshooting and change." },
  { icon: Server, title: "Systems & self-hosting", text: "Manage Linux systems and use containers or virtualization to isolate workloads and make deployments repeatable." },
  { icon: Workflow, title: "Service delivery", text: "Route public traffic through a reverse proxy and automate repeatable deployment and maintenance work." },
  { icon: Radio, title: "Monitoring & reliability", text: "Use monitoring and meaningful health signals to identify faults, then make recovery steps easy to repeat." },
];

export function Skills() {
  return (
    <section aria-labelledby="skills-heading">
      <SectionHeading path="skills" id="skills-heading" title="Technical skills" />
      <div className="skill-grid">
        {skillGroups.map(({ name, icon: Icon, skills }) => (
          <article key={name} className="skill-card">
            <Icon size={22} />
            <h3>{name}</h3>
            <ul>{skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
          </article>
        ))}
      </div>
    </section>
  );
}

export function InfrastructureContent({ full = false }: { full?: boolean }) {
  return (
    <section aria-labelledby="infrastructure-heading">
      <SectionHeading path="infrastructure" id="infrastructure-heading" title="Infrastructure & engineering" page={full}
        description="How I approach networks, deployments, and the systems that keep services running."
        action={!full && <Link className="text-link" href="/infrastructure">Explore infrastructure <ArrowRight size={16} /></Link>} />
      <div className="infrastructure-layout">
        <div className="approach-grid">
          {approaches.map(({ title, text, icon: Icon }) => (
            <article key={title}><Icon size={20} /><h3>{title}</h3><p>{text}</p></article>
          ))}
        </div>
        <Topology engineering />
      </div>
    </section>
  );
}

export function OpenSource() {
  return (
    <section aria-labelledby="github-heading">
      <SectionHeading path="opensource" id="github-heading" title="On GitHub"
        action={<a className="text-link" href={site.github}><Github size={16} /> @andriffx <ArrowUpRight size={16} /></a>} />
      <GitHubPanel />
    </section>
  );
}

export function CurrentFocus() {
  return (
    <section className="focus-section" aria-labelledby="focus-heading">
      <SectionHeading path="focus" id="focus-heading" title="Current focus" />
      <div className="focus-panel">
        <div className="topology-bar"><span><Terminal size={15} /> current-focus</span></div>
        <div>
          <p><span>›</span> Infrastructure</p>
          <p>Infrastructure automation, secure service publishing, and container deployments for self-hosted services.</p>
          <p><span>›</span> Software</p>
          <p>Full-stack web development, management dashboards, and practical developer utilities.</p>
        </div>
      </div>
    </section>
  );
}

export function AboutIntro({ full = false }: { full?: boolean }) {
  return (
    <section aria-labelledby="about-heading">
      <SectionHeading path="about" id="about-heading" title={`I’m ${site.owner}.`} page={full}
        description={`${site.role} · ${site.location}`}
        action={!full && <Link className="text-link" href="/about">More about me <ArrowRight size={16} /></Link>} />
      <div className="about-copy">
        <p>{site.about}</p>
        <p>I keep systems simple, automate what can be automated, and build for reliability.</p>
        {full && <p>I learn by doing. In my homelab, I use Proxmox, Docker, Podman, and TrueNAS to experiment with self-hosting, remote access, storage, and deployment workflows.</p>}
        {full && <a href={site.github} className="text-link"><Github size={16} /> Connect on GitHub <ArrowUpRight size={16} /></a>}
      </div>
    </section>
  );
}
