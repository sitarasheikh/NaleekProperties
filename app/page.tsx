import Testimonials from "@/components/home/Testimonials";
import Image from "next/image";
import { Button, Cta, PropertyCard, Services, Steps, Values } from "@/components/ui";
import { company, forLease, forSale, founderBio, tagline } from "@/lib/data";
export default function Home(){const featured=[forSale[0],forSale[2],forLease[1]];return <>
 <section className="hero"><video autoPlay muted loop playsInline poster="/images/hero-mobile.jpg" src="/assets/hero.mp4"/><img src="/images/hero-mobile.jpg" alt=""/>
 <div><p>Naleek Properties Realty, Houston, Texas</p><h1>{tagline}</h1><p>Buying, selling, leasing and investing, with personal guidance built on integrity and a client-first approach.</p><Button href="/contact" light>Start your journey</Button></div></section>
 <section className="wrap intro"><h2>Real estate built around you</h2><p>{company[0]}</p><p>{company[2]}</p></section>
 <div className="band"><section className="wrap split"><Image src="/images/founder.jpg" alt="Khadeja Kamiti, Founder and Broker" width={1862} height={2016}/><div><h2>Our story</h2><p>{company[1]}</p><p>{founderBio[1]}</p><p>{company[3]}</p><br/><Button href="/about">Read our story</Button></div></section></div>
 <section className="wrap"><h2>Featured properties</h2><div className="grid3">{featured.map(p=><PropertyCard key={p.street} p={p}/>)}</div><Button href="/properties">View All Properties</Button></section>
 <div className="band"><Services/></div><Steps/><Values/><Testimonials/><Cta/></>}
