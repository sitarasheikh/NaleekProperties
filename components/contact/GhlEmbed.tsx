"use client";
import { useEffect } from "react";
// Renders a GoHighLevel iframe as supplied, then loads GHL's resize script each time it appears.
export default function GhlEmbed({html,className}:{html:string;className:string}){
 useEffect(()=>{const s=document.createElement("script");s.src="https://link.msgsndr.com/js/form_embed.js";s.async=true;document.body.appendChild(s);return()=>s.remove()},[]);
 return <div className={className} dangerouslySetInnerHTML={{__html:html}}/>}
