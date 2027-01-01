"use client";
import { useState } from "react";
import { PropertyCard } from "@/components/ui";
import { forLease, forSale, type Property } from "@/lib/data";
const all=[...forSale.map(p=>({...p,deal:"sale"})),...forLease.map(p=>({...p,deal:"lease"}))];
const type=(p:Property)=>p.facts[0].replace(/^(For Sale, |Rental - )/,"");
const count=(p:Property,w:string)=>Number(p.facts.find(f=>f.includes(w))?.split(" ")[0]??0);
const money=(p:Property)=>Number(p.price.replace(/\D/g,""));
const ranges:Record<string,[string,number,number][]>={
 sale:[["Under $200,000",0,199999],["$200,000 to $250,000",200000,250000],["Over $250,000",250001,Infinity]],
 lease:[["Under $2,500",0,2499],["$2,500 to $3,000",2500,3000],["Over $3,000",3001,Infinity]]};
const none={deal:"all",type:"",price:"",beds:"0",baths:"0"};
export default function PropertyBrowser(){
 const [f,setF]=useState(none);
 const set=(k:keyof typeof none,v:string)=>setF(o=>({...o,[k]:v,...(k==="deal"?{price:"",type:""}:{})}));
 const pool=all.filter(p=>f.deal==="all"||p.deal===f.deal);
 const range=f.price?ranges[f.deal][Number(f.price)]:null;
 const shown=pool.filter(p=>(!f.type||type(p)===f.type)&&(!range||(money(p)>=range[1]&&money(p)<=range[2]))&&count(p,"bed")>=Number(f.beds)&&count(p,"full bath")>=Number(f.baths));
 const select=(k:keyof typeof none,label:string,opts:[string,string][],off=false)=><label>{label}<select value={f[k]} disabled={off} onChange={e=>set(k,e.target.value)}>{opts.map(([v,t])=><option key={v} value={v}>{t}</option>)}</select></label>;
 return <section className="wrap market">
  <h2>Featured properties</h2>
  <div className="deals" role="group" aria-label="Listing type">{[["all","All"],["sale","For Sale"],["lease","For Lease"]].map(([v,t])=><button key={v} type="button" aria-pressed={f.deal===v} onClick={()=>set("deal",v)}>{t}</button>)}</div>
  <div className="filters">
   {select("type","Property type",[["","Any type"],...[...new Set(pool.map(type))].map(t=>[t,t] as [string,string])])}
   {select("price",f.deal==="all"?"Price (choose sale or lease)":"Price",[["","Any price"],...(ranges[f.deal]??[]).map((x,i)=>[String(i),x[0]] as [string,string])],f.deal==="all")}
   {select("beds","Bedrooms",[["0","Any"],["1","1+"],["2","2+"],["3","3+"]])}
   {select("baths","Full bathrooms",[["0","Any"],["2","2+"],["3","3+"]])}
   <button type="button" className="btn line" onClick={()=>setF(none)}>Reset filters</button></div>
  <p role="status">{shown.length} {shown.length===1?"property":"properties"}</p>
  {shown.length?<div className="listings">{shown.map(p=><PropertyCard key={p.street} p={p} deal={p.deal}/>)}</div>:<p>No listings match these filters. Reset them to see every property.</p>}
 </section>}
