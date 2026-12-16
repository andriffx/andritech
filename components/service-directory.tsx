"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimateIcon } from "@animate-ui/react/icons";
import { Button } from "@animate-ui/react/primitives/buttons/button";
import { Fade } from "@animate-ui/react/primitives/effects/fade";
import { Select } from "@animate-ui/react/primitives/radix-ui/select";
import {
  ArrowUpRight, Boxes, Check, Cloud, CodeXml, FlaskConical, Globe2, LockKeyhole,
  Network, Play, SlidersHorizontal, Workflow, Wrench,
} from "lucide-react";
import { ArrowRight } from "@/components/animate-ui/icons/arrow-right";
import { ArrowDown } from "@/components/animate-ui/icons/arrow-down";
import { Search } from "@/components/animate-ui/icons/search";
import { filterServices, serviceCategories, statusLabels, type Service, type ServiceCategory, type ServiceStatus } from "@/lib/services";

const categoryIcons = {
  "Web Applications": Globe2,
  "Developer Tools": CodeXml,
  "Network & Infrastructure": Network,
  Automation: Workflow,
  "Cloud & Storage": Cloud,
  "Media & Entertainment": Play,
  Utilities: Wrench,
  Experiments: FlaskConical,
};

const categoryOptions = ["All", ...serviceCategories] as const;

type Statuses = Partial<Record<string, ServiceStatus>>;

function useStatuses(enabled: boolean) {
  const [statuses, setStatuses] = useState<Statuses>({});

  useEffect(() => {
    if (!enabled) return;
    const controller = new AbortController();
    fetch("/api/status", { signal: controller.signal })
      .then(async (response) => {
        if (response.ok) {
          const body = await response.json() as { statuses: Statuses };
          setStatuses(body.statuses);
        }
      })
      .catch(() => {});
    return () => controller.abort();
  }, [enabled]);

  return statuses;
}

export function StatusBadge({ status }: { status: ServiceStatus }) {
  return <span className="service-status" data-status={status}><span className="signal-dot" /> {statusLabels[status]}</span>;
}

export function StatusList({ items }: { items: readonly Service[] }) {
  const statuses = useStatuses(items.length > 0);
  if (!items.length) {
    return <p className="notice"><span className="signal-dot" /> No publicly listed services to monitor yet.</p>;
  }

  return (
    <ul className="status-list">
      {items.map((service) => (
        <li key={service.id}>
          <a href={service.url}>{service.name} <ArrowUpRight size={14} /></a>
          <StatusBadge status={statuses[service.id] ?? "unknown"} />
        </li>
      ))}
    </ul>
  );
}

export function ServiceDirectory({ items, featuredFirst = false }: { items: readonly Service[]; featuredFirst?: boolean }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<ServiceCategory | "All">("All");
  const [searchFocused, setSearchFocused] = useState(false);
  const statuses = useStatuses(items.length > 0);
  const results = filterServices(items, query, category);
  const featured = featuredFirst && category === "All" && !query.trim()
    ? results.filter((service) => service.featured) : [];
  const standard = featured.length ? results.filter((service) => !service.featured) : results;

  function cards(services: Service[]) {
    return (
      <div className="service-grid">
        {services.map((service) => {
          const Icon = categoryIcons[service.category];
          const status = statuses[service.id];
          return (
            <Fade key={service.id} asChild initialOpacity={0.85}>
              <article className="service-card">
                <span className="card-icon"><Icon size={20} /></span>
                <h3><a className="stretched-link" href={service.url}>{service.name} <ArrowUpRight size={17} /></a></h3>
                <p>{service.description}</p>
                <p className="card-meta">{service.category}</p>
                <div className="service-card-footer">
                  <span>{service.access === "Login Required" ? <LockKeyhole size={13} /> : <Globe2 size={13} />} {service.access}</span>
                  {status && status !== "unknown" && <StatusBadge status={status} />}
                </div>
                <span className="service-url">{service.url.replace(/^https:\/\//, "")}</span>
              </article>
            </Fade>
          );
        })}
      </div>
    );
  }

  return (
    <div className="directory">
      <div className="directory-toolbar" role="search" aria-label="Filter services">
        <div className="search-field">
          <Search size={17} aria-hidden="true" animate={searchFocused} />
          <input aria-label="Search services" type="search" placeholder="Search services…" value={query}
            onChange={(event) => setQuery(event.target.value)} onFocus={() => setSearchFocused(true)} onBlur={() => setSearchFocused(false)} />
        </div>
        <Select.Root value={category} onValueChange={(value) => setCategory(categoryOptions.find((item) => item === value) ?? "All")}>
          <AnimateIcon asChild animateOnHover>
            <Select.Trigger className="category-select" aria-label="Service category">
              <SlidersHorizontal size={16} />
              <span className="category-select-label"><Select.Value>{category === "All" ? "All categories" : category}</Select.Value></span>
              <Select.Icon asChild><ArrowDown size={14} aria-hidden="true" /></Select.Icon>
            </Select.Trigger>
          </AnimateIcon>
          <Select.Portal>
            <Select.Content className="category-options" position="popper" sideOffset={5} collisionPadding={12}>
              <Select.Viewport className="category-options-viewport">
                {categoryOptions.map((item) => (
                  <Select.Item className="category-option" value={item} key={item}>
                    <Select.ItemText>{item === "All" ? "All categories" : item}</Select.ItemText>
                    <Select.ItemIndicator className="category-option-indicator"><Check size={15} /></Select.ItemIndicator>
                  </Select.Item>
                ))}
              </Select.Viewport>
            </Select.Content>
          </Select.Portal>
        </Select.Root>
      </div>
      <p className="sr-only" role="status">{results.length} {results.length === 1 ? "service" : "services"} found</p>
      {results.length ? (
        <>
          {featured.length > 0 && <><h3 className="directory-subheading">Featured services</h3>{cards(featured)}</>}
          {standard.length > 0 && <>{featured.length > 0 && <h3 className="directory-subheading">More services</h3>}{cards(standard)}</>}
        </>
      ) : (
        <Fade className="directory-empty" initialOpacity={items.length ? 0.85 : 1}>
          <span className="directory-empty-icon"><Boxes size={17} strokeWidth={1.6} /></span>
          <h3>{items.length ? "No matching services" : "No public services listed yet"}</h3>
          <p>{items.length ? "Try another search or category." : "Explore the projects behind AndriTech while the directory takes shape."}</p>
          <AnimateIcon asChild animateOnHover>
            {items.length
              ? <Button className="text-link" type="button" onClick={() => { setQuery(""); setCategory("All"); }}>Clear filters <ArrowRight size={15} aria-hidden="true" /></Button>
              : <Link className="text-link" href="/projects">Browse projects <ArrowRight size={15} aria-hidden="true" /></Link>}
          </AnimateIcon>
        </Fade>
      )}
    </div>
  );
}
