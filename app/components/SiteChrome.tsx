import Link from "next/link";
import { ReactNode } from "react";

export function SubHeader() {
  return <header className="site-header sub-header"><Link className="brand" href="/"><img src="/apex-logo.png" alt=""/><span>APEX <b>AUTOMOTIVE</b></span></Link><nav aria-label="Primary navigation"><Link href="/">Home</Link><Link href="/facility">Facility</Link><Link href="/specialty">Specialty shops</Link><Link href="/parts">Parts & tire</Link><Link href="/support">Support</Link><Link href="/pricing">Pricing</Link></nav><Link className="header-cta" href="/#apply">Apply <span>↗</span></Link></header>;
}

export function DetailPage({ eyebrow, title, intro, image, imageAlt, children }: { eyebrow:string; title:string; intro:string; image:string; imageAlt:string; children:ReactNode }) {
  return <main><SubHeader/><section className="detail-hero"><img src={image} alt={imageAlt}/><div><p className="eyebrow"><span/>{eyebrow}</p><h1>{title}</h1><p>{intro}</p></div></section>{children}<section className="detail-cta"><p className="section-kicker">Founding shop applications</p><h2>Build your business<br/>inside Apex.</h2><Link className="primary-cta" href="/#apply">Start your application <span>↗</span></Link></section></main>;
}

export function FeatureGrid({ items }: { items:Array<[string,string,string]> }) {
  return <section className="detail-grid">{items.map(([n,t,c])=><article key={n}><span>{n}</span><h2>{t}</h2><p>{c}</p></article>)}</section>;
}
