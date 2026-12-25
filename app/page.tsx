import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Code2, UsersRound, Mail, MapPin, MoveUpRight } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import ProjectCard from "@/components/ProjectCard";
import ProjectVisual from "@/components/ProjectVisual";
import { achievements, certifications, education, experience, profile, projects, skillGroups, spokenLanguages } from "@/lib/data";

export default function Home() {
  const featured = projects.filter((project) => project.featured);
  return <main id="top">
    <section className="hero-section container">
      <div className="hero-copy">
        <div className="availability"><span className="status-pulse" /> {profile.availability}</div>
        <p className="hero-kicker">HELLO, I'M NIKHIL WAGH</p>
        <h1>I build digital<br /><span>things that</span><br /><em>matter.</em></h1>
        <p className="hero-description">{profile.intro} Focused on clean engineering, thoughtful user experiences and turning ideas into working products.</p>
        <div className="hero-actions"><a className="button button-primary" href="#work">Explore my work <ArrowUpRight size={16} /></a><a className="button button-ghost" href={profile.resume} target="_blank" rel="noreferrer">View resume <ArrowUpRight size={16} /></a></div>
        <div className="hero-socials"><a href={profile.github} target="_blank" rel="noreferrer"><Code2 size={16} /> GitHub</a><a href={profile.linkedin} target="_blank" rel="noreferrer"><UsersRound size={16} /> LinkedIn</a><span><MapPin size={15} /> {profile.location}</span></div>
      </div>
      <div className="hero-art"><div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" /><div className="hero-monogram"><span>N</span><span>W</span><i>.</i></div><div className="hero-art-label label-top">SOFTWARE<br />DEVELOPER</div><div className="hero-art-label label-bottom">JAVA · WEB · BACKEND</div><div className="hero-coordinate">18°31' N<br />73°51' E</div></div>
      <a className="scroll-cue" href="#work"><span>SCROLL TO EXPLORE</span><ArrowDown size={14} /></a>
    </section>

    <section className="intro-strip"><div className="container intro-strip-inner"><span>BUILDING WITH PURPOSE</span><p>From real-world civic technology to personal products — I enjoy solving problems across the stack.</p><span>01 — 04</span></div></section>

    <section className="section container" id="work">
      <SectionHeading eyebrow="SELECTED WORK · 2024—2026" title="A few things I've built." description="A mix of real-world product work, personal experiments and academic projects." href="/projects/cycleaudit" linkLabel="Explore a case study" />
      <div className="project-grid">{featured.map((project) => <ProjectCard key={project.slug} project={project} />)}</div>
      <div className="all-projects-row"><span>More details, decisions and technical breakdowns inside each case study.</span><Link href="/projects">View all projects <ArrowRight size={15} /></Link></div>
    </section>

    <section className="about-section" id="about"><div className="container about-grid">
      <div className="about-heading"><p className="eyebrow">A LITTLE ABOUT ME</p><h2>Curious by nature.<br /><span>Developer by choice.</span></h2><p className="about-note">I like understanding how things work — then building a useful version of them.</p></div>
      <div className="about-content"><p className="about-lead">I'm a Computer Engineering student at Keystone School of Engineering, SPPU, with hands-on experience building and shipping software.</p><p>During my internship at Parisar NGO, I worked on CycleAudit, a live platform supporting cycling infrastructure audits in Pune. Outside that experience, I've built projects across Android, web development, databases and fitness technology.</p><p>I care about the details behind a product: reliable data, clear interfaces, maintainable code and the real problem being solved.</p><div className="about-facts"><div><strong>2023—27</strong><span>Computer Engineering</span></div><div><strong>7.99 / 10</strong><span>Current CGPA</span></div><div><strong>Nov 2026</strong><span>Internship completed</span></div></div></div>
    </div></section>

    <section className="section container" id="experience"><SectionHeading eyebrow="WHERE I'VE WORKED & LEARNED" title="Experience & education." description="The teams, institutions and learning that shaped my engineering journey." />
      <div className="timeline-layout"><div className="timeline-column"><p className="column-label">EXPERIENCE</p>{experience.map((item) => <div className="timeline-item" key={item.company}><div className="timeline-marker" /><div className="timeline-date">{item.period}</div><h3>{item.role}</h3><div className="timeline-company">{item.company} <span>· {item.location}</span></div><p>{item.description}</p><span className="timeline-chip">Internship completed</span></div>)}</div>
      <div className="timeline-column education-column"><p className="column-label">EDUCATION</p>{education.map((item) => <div className="education-item" key={item.qualification}><div className="timeline-date">{item.period}</div><h3>{item.qualification}</h3><p>{item.institution}</p><span className="education-result">{item.result}</span></div>)}</div></div>
    </section>

    <section className="skills-section"><div className="container"><SectionHeading eyebrow="MY TOOLKIT" title="Tools of the trade." description="Technologies I've used to build, connect, test and ship software." /><div className="skills-grid">{skillGroups.map((group, index) => <div className="skill-group" key={group.title}><span className="skill-index">0{index + 1}</span><h3>{group.title}</h3><div className="skill-tags">{group.items.map((item) => <span key={item}>{item}</span>)}</div></div>)}</div><div className="spoken-row"><span>LANGUAGES</span>{spokenLanguages.map((language) => <span key={language}>{language}</span>)}</div></div></section>

    <section className="section container" id="recognition"><SectionHeading eyebrow="MILESTONES & CREDENTIALS" title="Proof of progress." description="A few milestones from academics, technology and beyond." /><div className="recognition-grid"><div className="achievement-list">{achievements.map((item, index) => <div className="achievement-item" key={item.title}><span className="achievement-number">0{index + 1}</span><div><span className="achievement-tag">{item.tag}</span><h3>{item.title}</h3><p>{item.detail}</p></div><MoveUpRight size={17} /></div>)}</div><div className="cert-panel"><div className="cert-panel-head"><span>CERTIFICATIONS</span><span>05 ITEMS</span></div>{certifications.map((cert) => <div className="cert-item" key={cert.name}><div className="cert-mark">{cert.mark}</div><div><h3>{cert.name}</h3><p>{cert.issuer}</p><span>{cert.detail}</span></div><ArrowUpRight size={15} /></div>)}</div></div></section>

    <section className="contact-section" id="contact"><div className="container contact-inner"><p className="eyebrow">HAVE A PROJECT OR OPPORTUNITY?</p><h2>Let's make something<br /><span>meaningful.</span></h2><p className="contact-copy">I'm open to connecting about software development roles, interesting projects and opportunities to learn and contribute.</p><a className="contact-email" href={`mailto:${profile.email}`}>{profile.email} <ArrowUpRight size={19} /></a><div className="contact-bottom"><div><a href={profile.github} target="_blank" rel="noreferrer"><Code2 size={17} /> GitHub</a><a href={profile.linkedin} target="_blank" rel="noreferrer"><UsersRound size={17} /> LinkedIn</a><a href={`mailto:${profile.email}`}><Mail size={17} /> Email</a></div><span>BASED IN PUNE, INDIA · OPEN TO OPPORTUNITIES</span></div></div></section>
  </main>;
}
