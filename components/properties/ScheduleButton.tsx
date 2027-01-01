"use client";
import { useRef, useState } from "react";
import GhlCalendar from "@/components/contact/GhlCalendar";
export default function ScheduleButton({property}:{property:string}){
 const ref=useRef<HTMLDialogElement>(null);const [open,setOpen]=useState(false);
 return <><button type="button" className="btn" onClick={()=>{setOpen(true);ref.current?.showModal()}}>Schedule a Meeting</button>
 <dialog ref={ref} className="modal" aria-label="Schedule a meeting" onClose={()=>setOpen(false)} onClick={e=>{if(e.target===ref.current)ref.current?.close()}}>
  {open&&<div><button type="button" className="close" onClick={()=>ref.current?.close()}>Close</button><h2>Schedule a meeting</h2><p>{property}</p><GhlCalendar/></div>}</dialog></>}
