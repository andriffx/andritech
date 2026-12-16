import { site } from "@/lib/site";
import { HeroActions } from "./hero-actions";
import { Topology } from "./terminal";

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="shell hero-inner">
        <div className="hero-content">
          <div className="terminal-prompt"><span aria-hidden="true">›</span> andritech@network:~$ <strong>whoami</strong></div>
          <h1 id="hero-title">Hey, I’m <span>{site.owner}.</span></h1>
          <p className="hero-identity">Network Engineer who loves to code.</p>
          <p className="hero-description">I build infrastructure, automate workflows, and write software that makes everyday operations easier.</p>
          <HeroActions />
          <p className="hero-status"><span className="signal-dot" aria-hidden="true" /> Based in {site.location}</p>
        </div>
        <Topology />
      </div>
    </section>
  );
}
