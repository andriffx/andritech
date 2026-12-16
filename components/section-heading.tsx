import type { ReactNode } from "react";

export function SectionHeading({ path, title, description, action, id, page = false }: {
  path: string;
  title: string;
  description?: string;
  action?: ReactNode;
  id?: string;
  page?: boolean;
}) {
  const Heading = page ? "h1" : "h2";
  return (
    <div className={page ? "section-heading page-heading" : "section-heading"}>
      <div>
        <div className="section-path"><span aria-hidden="true">›</span> ~/{path}</div>
        <Heading id={id}>{title}</Heading>
        {description && <p>{description}</p>}
      </div>
      {action && <div className="heading-action">{action}</div>}
    </div>
  );
}
