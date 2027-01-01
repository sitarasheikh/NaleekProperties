import Image from "next/image";
import PropertyBrowser from "@/components/properties/PropertyBrowser";
import { Cta } from "@/components/ui";
export const metadata={title:"Properties | Naleek Properties"};
export default function Properties(){return <>
 <header className="prophero"><h1>Properties</h1></header>
 <div className="band"><section className="feature"><Image src="/images/hadley.jpeg" alt="3523 Hadley St, Houston" width={1200} height={800} sizes="(max-width:900px) 100vw, 50vw"/>
 <div><p>Properties for sale and lease</p><h2>Find your next property in Houston</h2><p>Whether you are searching for a home to buy, a place to lease or land to build on, browse our listings and talk with us about the ones that interest you. Availability can change, so please confirm before making plans.</p></div></section></div>
 <PropertyBrowser/><Cta/></>}
