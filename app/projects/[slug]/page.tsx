import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check, Github, Globe2 } from "lucide-react";
import ProjectVisual from "@/components/ProjectVisual";
import { projects } from "@/lib/data";

export function generateStaticParams() { return projects.map((project) => ({ slug: project.slug })); }
export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  const next = projects[(projects.findIndex((item) => item.slug === slug) + 1) % projects.length];
  return <main className="project-detail-page"><div className="container project-detail-container"><Link href="/#work" className="back-link"><ArrowLeft size={15} /> Back to selected work</Link><div className="detail-intro"><p className="eyebrow">{project.number} / {project.category}</p><h1>{project.name}<span>.</span></h1><p>{project.description}</p><div className="detail-actions"><a className="button button-primary" href={project.repo} target="_blank" rel="noreferrer"><Github size={16} /> View GitHub <ArrowUpRight size={15} /></a>{project.live && <a className="button button-ghost" href={project.live} target="_blank" rel="noreferrer"><Globe2 size={16} /> Live application <ArrowUpRight size={15} /></a>}</div></div><div className="detail-visual"><ProjectVisual type={project.visual} /></div><div className="detail-content-grid"><div><p className="eyebrow">OVERVIEW</p><h2>What I worked on.</h2><p className="detail-role">{project.role}</p><div className="detail-highlights">{project.highlights.map((highlight) => <div key={highlight}><span><Check size={14} /></span><p>{highlight}</p></div>)}</div></div><aside className="detail-sidebar"><div><span>YEAR</span><strong>{project.year}</strong></div><div><span>PROJECT TYPE</span><strong>{project.category}</strong></div><div><span>TECH STACK</span><div className="tag-list">{project.stack.map((item) => <span key={item}>{item}</span>)}</div></div></aside></div><Link href={`/projects/${next.slug}`} className="next-project"><span><small>NEXT PROJECT</small><strong>{next.name}</strong></span><ArrowUpRight size={22} /></Link></div></main>;
}
