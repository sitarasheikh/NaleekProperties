"use client";
import Image from "next/image";
import { useState } from "react";
import type { Agent } from "@/lib/agents";
import s from "./agents.module.css";
export default function AgentCard({a}:{a:Agent}){const [show,setShow]=useState(false);return <article className={s.card}>
 <div className={s.face}>{a.img?<Image src={a.img} alt={a.name} fill sizes="(max-width:640px) 100vw, 33vw"/>:<b aria-hidden>{a.name.split(" ").map(w=>w[0]).join("")}</b>}</div>
 <div className={s.body}><h3>{a.name}</h3><p className={s.title}>{a.title}</p><p>Naleek Properties, LLC</p>
 {a.badge&&<p>{a.badge}</p>}{a.email&&<p>{a.email}</p>}
 {a.license&&<dl><dt>TREC name</dt><dd>{a.legal}</dd><dt>License #</dt><dd>{a.license}</dd><dt>License type</dt><dd>Sales Agent</dd><dt>Sponsor date</dt><dd>{a.sponsored}</dd><dt>Expiration date</dt><dd>{a.expires}</dd></dl>}
 {a.bio&&<details><summary>Biography</summary>{a.bio.map(x=><p key={x}>{x}</p>)}</details>}
 <button type="button" className={s.phoneButton} aria-pressed={show} onClick={()=>setShow(true)}>{show?a.phone||"No Found":"View Phone"}</button></div></article>}
