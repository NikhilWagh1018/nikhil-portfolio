import Link from "next/link";
export default function NotFound() { return <main className="not-found container"><p className="eyebrow">404 / PAGE NOT FOUND</p><h1>That page isn't<br /><span>in the build.</span></h1><Link className="button button-primary" href="/">Return home ↗</Link></main>; }
