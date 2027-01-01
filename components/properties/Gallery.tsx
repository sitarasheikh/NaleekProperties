"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import s from "./gallery.module.css";
export default function Gallery({images,label}:{images:string[];label:string}){
 const [i,setI]=useState(0);const x=useRef(0);const strip=useRef<HTMLDivElement>(null);const n=images.length;
 const go=(k:number)=>setI((k+n)%n);
 useEffect(()=>{const el=strip.current,t=el?.children[i] as HTMLElement|undefined;if(el&&t)el.scrollTo({left:t.offsetLeft-(el.clientWidth-t.clientWidth)/2,behavior:"smooth"})},[i]);
 if(!n)return null;
 return <div className={s.gallery} role="region" aria-roledescription="carousel" aria-label={`Photos of ${label}`} onKeyDown={e=>{if(e.key==="ArrowLeft")go(i-1);if(e.key==="ArrowRight")go(i+1)}}>
  <div className={s.stage} tabIndex={0} onTouchStart={e=>{x.current=e.touches[0].clientX}} onTouchEnd={e=>{const d=e.changedTouches[0].clientX-x.current;if(Math.abs(d)>40)go(d<0?i+1:i-1)}}>
   <div className={s.track} style={{transform:`translateX(-${i*100}%)`}}>{images.map((src,k)=><div key={src} className={s.slide} aria-hidden={k!==i}><Image src={src} alt={`${label}, photo ${k+1} of ${n}`} fill sizes="(max-width:1200px) 100vw, 1150px" loading={k===0?"eager":"lazy"}/></div>)}</div>
   {n>1&&<><button type="button" className={`${s.arrow} ${s.prev}`} aria-label="Previous photo" onClick={()=>go(i-1)}>‹</button>
   <button type="button" className={`${s.arrow} ${s.next}`} aria-label="Next photo" onClick={()=>go(i+1)}>›</button>
   <span className={s.count} aria-live="polite">{i+1} / {n}</span></>}
  </div>
  {n>1&&<div className={s.thumbs} ref={strip}>{images.map((src,k)=><button type="button" key={src} aria-label={`Show photo ${k+1}`} aria-current={k===i} onClick={()=>go(k)}><Image src={src} alt="" fill sizes="96px"/></button>)}</div>}
 </div>}
