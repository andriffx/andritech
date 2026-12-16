"use client";

import Link from "next/link";
import { AnimateIcon } from "@animate-ui/react/icons";
import { ArrowDown } from "@/components/animate-ui/icons/arrow-down";
import { ArrowRight } from "@/components/animate-ui/icons/arrow-right";

export function HeroActions() {
  return (
    <div className="hero-actions">
      <AnimateIcon asChild animateOnHover>
        <a className="button primary-button" href="#services">Explore Services <ArrowDown size={16} aria-hidden="true" /></a>
      </AnimateIcon>
      <AnimateIcon asChild animateOnHover>
        <Link className="button secondary-button" href="/projects">View Projects <ArrowRight size={16} aria-hidden="true" /></Link>
      </AnimateIcon>
    </div>
  );
}
