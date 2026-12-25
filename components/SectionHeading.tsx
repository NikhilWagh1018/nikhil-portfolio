import { ArrowUpRight } from "lucide-react";

export default function SectionHeading({ eyebrow, title, description, href, linkLabel }: {
  eyebrow: string; title: string; description?: string; href?: string; linkLabel?: string;
}) {
  return (
    <div className="section-heading">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
        {description && <p className="section-description">{description}</p>}
      </div>
      {href && linkLabel && <a className="text-link" href={href}>{linkLabel}<ArrowUpRight size={15} /></a>}
    </div>
  );
}
