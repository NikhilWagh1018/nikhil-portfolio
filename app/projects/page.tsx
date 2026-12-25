import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import ProjectCard from "@/components/ProjectCard";
import SectionHeading from "@/components/SectionHeading";
import { projects } from "@/lib/data";

export default function ProjectsPage() {
  return <main className="container project-detail-container"><Link href="/" className="back-link"><ArrowLeft size={15} /> Back home</Link><div className="detail-intro"><p className="eyebrow">PROJECT ARCHIVE · 2024—2026</p><h1>Selected work<span>.</span></h1><p>A collection of products, experiments and academic work. Each project reflects a problem I wanted to understand and a solution I worked to build.</p></div><div className="project-grid">{projects.map((project) => <ProjectCard key={project.slug} project={project} />)}</div><div className="all-projects-row"><span>Have something interesting in mind?</span><a href="mailto:waghnikhil1018@gmail.com">Let's talk <ArrowUpRight size={15} /></a></div></main>;
}
