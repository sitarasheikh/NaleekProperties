import { FaFacebookF, FaInstagram, FaTiktok } from "react-icons/fa6";
import { social } from "@/lib/data";
export default function Social(){return <p className="social">{([["Instagram",social.instagram,FaInstagram],["TikTok",social.tiktok,FaTiktok],["Facebook",social.facebook,FaFacebookF]] as const).map(([n,h,I])=><a key={n} href={h} aria-label={n} target="_blank" rel="noopener noreferrer"><I size={20}/></a>)}</p>}
