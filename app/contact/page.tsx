import GhlForm from "@/components/contact/GhlForm";
import Social from "@/components/Social";
import { contact } from "@/lib/data";
export const metadata={title:"Contact | Naleek Properties"};
export default async function Contact({searchParams}:{searchParams:Promise<{subject?:string}>}){const {subject}=await searchParams;return <section className="touch">
 <div><h1>Get in touch</h1><GhlForm subject={subject}/></div>
 <aside><h2>Contact details</h2><p>Naleek Properties Realty<br/><a href={`tel:${contact.tel}`}>{contact.phone}</a><br/><a href={`mailto:${contact.email}`}>{contact.email}</a></p><p>Address<br/>{contact.address}</p><Social/></aside></section>}
