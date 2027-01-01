import Link from "next/link";
import { notFound } from "next/navigation";
import Gallery from "@/components/properties/Gallery";
import ScheduleButton from "@/components/properties/ScheduleButton";
import s from "@/components/properties/gallery.module.css";
import { forLease, forSale } from "@/lib/data";
import { galleries } from "@/lib/galleries";
const all=[...forSale,...forLease];
const find=(slug:string)=>all.find(p=>galleries[p.street]?.slug===slug);
export const dynamicParams=false;
export const generateStaticParams=()=>all.map(p=>({slug:galleries[p.street].slug}));
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const p=find((await params).slug);return {title:`${p?.street} | Naleek Properties`}}
export default async function Detail({params}:{params:Promise<{slug:string}>}){
 const p=find((await params).slug);if(!p)notFound();
 return <section className={`wrap ${s.detail}`}>
  <Link href="/properties">Back to all properties</Link>
  <h1>{p.street}</h1><p>{p.city}</p>
  <Gallery key={p.street} images={galleries[p.street].images} label={p.street}/>
  <p className="price">{p.price}</p>
  <ul>{p.facts.map(f=><li key={f}>{f}</li>)}</ul>
  <p>{p.status} · {p.agent}, Naleek Properties, LLC</p>
  <ScheduleButton property={`${p.street}, ${p.city}`}/>
 </section>}
