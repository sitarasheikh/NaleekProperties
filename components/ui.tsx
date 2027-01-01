import Image from "next/image";
import Link from "next/link";
import type { Property } from "@/lib/data";
import ScheduleButton from "@/components/properties/ScheduleButton";
import { harLinks, services, steps } from "@/lib/config";
import { galleries } from "@/lib/galleries";
import { values } from "@/lib/data";
export const Button=({href,children,light}:{href:string;children:React.ReactNode;light?:boolean})=><Link href={href} className={light?"btn btn-light":"btn"}>{children}</Link>;
export const PageHero=({title,text}:{title:string;text:string})=><header className="pagehero"><h1>{title}</h1><p>{text}</p></header>;
export const PropertyCard=({p,deal}:{p:Property;deal?:string})=><article className="card">
 <Link className="cardlink" href={`/properties/${galleries[p.street].slug}`} aria-label={`View ${p.street}, ${p.city}`}/>
 <div className="shot"><Image src={p.img} alt={`${p.street}, ${p.city}`} fill sizes="(max-width:700px) 100vw, 33vw"/><span>{deal?`For ${deal}`:p.status}</span></div>
 {deal&&<p className="status">{p.status}</p>}<p className="price">{p.price}</p><h3>{p.street}<br/>{p.city}</h3>
 <ul>{p.facts.map(f=><li key={f}>{f}</li>)}</ul>
 <p className="by">{p.agent}, Naleek Properties, LLC</p>
 <div className="actions">
  <ScheduleButton property={`${p.street}, ${p.city}`}/>
  {harLinks[p.street]&&<a className="btn line" href={harLinks[p.street]} target="_blank" rel="noopener noreferrer">Verify on HAR</a>}
  <Link className="btn line" href={`/contact?subject=${encodeURIComponent(p.street)}`}>Contact</Link></div></article>;
export const Listings=({title,items}:{title:string;items:Property[]})=><section className="wrap"><h2>{title}</h2><div className="grid3">{items.map(p=><PropertyCard key={p.street} p={p}/>)}</div></section>;
export const Cta=()=><section className="cta"><div><h2>Let’s Start a Conversation</h2><p>Your next address begins with an honest talk about where you want to be.</p><Button href="/contact" light>Contact us</Button></div></section>;
export const Services=()=><section className="wrap"><h2>How we can help</h2><div className="two">{services.map(([t,d])=><div key={t}><h3>{t}</h3><p>{d}</p></div>)}</div></section>;
export const Steps=()=><section className="wrap"><h2>Working with us</h2><ol className="steps">{steps.map(([t,d])=><li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol></section>;
export const Values=()=><section className="wrap"><h2>Our core values</h2><dl className="values">{values.map(([t,d])=><div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl></section>;
