"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav } from "@/lib/data";
export default function Navbar(){const [open,setOpen]=useState(false);const path=usePathname();const [down,setDown]=useState(false);
 useEffect(()=>{const f=()=>setDown(window.scrollY>40);f();addEventListener("scroll",f,{passive:true});return()=>removeEventListener("scroll",f)},[]);
 return <nav className={path==="/"||path==="/properties"?(down||open?"nav home":"nav home over"):"nav"}><Link href="/" onClick={()=>setOpen(false)}><Image src="/assets/logo.png" alt="Naleek Properties" width={76} height={76} priority/></Link>
 <button className="burger" aria-expanded={open} aria-label={open?"Close menu":"Open menu"} onClick={()=>setOpen(!open)}><span/><span/></button>
 <div className={open?"links open":"links"}>{nav.map(([l,h])=><Link key={h} href={h} aria-current={path===h?"page":undefined} onClick={()=>setOpen(false)}>{l}</Link>)}<a href="tel:+12812037545">281-203-7545</a></div></nav>}
