import Image from "next/image";
import Link from "next/link";
import Social from "@/components/Social";
import { contact, nav, tagline } from "@/lib/data";
export default function Footer(){return <footer><div className="wrap cols">
 <div><Image src="/assets/logo.png" alt="" width={120} height={120}/><h3>Naleek Properties Realty</h3><p>{tagline}</p><Social/></div>
 <div>{nav.map(([l,h])=><p key={h}><Link href={h}>{l}</Link></p>)}</div>
 <div><p><a href={`tel:${contact.tel}`}>{contact.phone}</a></p><p><a href={`mailto:${contact.email}`}>{contact.email}</a></p><p>{contact.address}</p></div>
 </div><p className="copy">© {new Date().getFullYear()} Naleek Properties Realty. All rights reserved.</p></footer>}
