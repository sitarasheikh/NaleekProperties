import AgentCard from "@/components/agents/AgentCard";
import s from "@/components/agents/agents.module.css";
import { Cta } from "@/components/ui";
import { team } from "@/lib/agents";
export const metadata={title:"Agents | Naleek Properties",formatDetection:{telephone:false}};
export default function Agents(){return <>
 <header className={s.hero}><div><h1>Our agents</h1><p>Meet the people behind Naleek Properties.</p></div></header>
 <section className="wrap"><div className={s.grid}>{team.map(a=><AgentCard key={a.name} a={a}/>)}</div></section><Cta/></>}
