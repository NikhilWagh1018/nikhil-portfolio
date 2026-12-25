import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import ProjectVisual from "@/components/ProjectVisual";

type Project = { slug: string; number: string; name: string; category: string; summary: string; stack: string[]; visual: string; accent: string };
export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link href={`/projects/${project.slug}`} className={`project-card accent-${project.accent}`}>
      <div className="project-card-visual"><ProjectVisual type={project.visual} compact /></div>
      <div className="project-card-body">
        <div className="project-meta"><span>{project.number} / SELECTED WORK</span><span>{project.category}</span></div>
        <div className="project-title-row"><h3>{project.name}</h3><span className="round-arrow"><ArrowUpRight size={18} /></span></div>
        <p>{project.summary}</p>
        <div className="tag-list">{project.stack.slice(0, 5).map((item) => <span key={item}>{item}</span>)}</div>
      </div>
    </Link>
  );
}
