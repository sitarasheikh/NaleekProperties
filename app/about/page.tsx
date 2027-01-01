import Image from "next/image";
import { Cta, Services, Steps, Values } from "@/components/ui";
import { company, founderBio, mission, tagline } from "@/lib/data";
export const metadata={title:"About | Naleek Properties"};
export default function About(){return <>
 <header className="contacthero" style={{backgroundImage:"url(/images/about.jpg)"}}><div><h1>About Naleek Properties Realty</h1><p>{tagline}</p></div></header>
 <section className="wrap split"><div><h2>Our story</h2>{company.map(x=><p key={x}>{x}</p>)}</div><Image src="/images/cta.jpg" alt="Modern home with pool at dusk" width={1920} height={1080}/></section>
 <div className="band"><section className="wrap split"><Image src="/images/founder.jpg" alt="Khadeja Kamiti, Founder and Broker" width={1862} height={2016}/><div><h2>Khadeja Kamiti</h2><h3>Founder &amp; Broker</h3>{founderBio.map(x=><p key={x}>{x}</p>)}</div></section></div>
 <section className="wrap"><h2>Our mission</h2><p>{mission}</p></section>
 <div className="band"><Values/></div>
 <Services/><Steps/>
 <Cta/></>}