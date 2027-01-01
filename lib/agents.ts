import { founderBio } from "@/lib/data";
export type Agent={name:string;img?:string;title?:string;phone?:string;email?:string;legal?:string;license?:string;sponsored?:string;expires?:string;badge?:string;bio?:string[]};
const sa=(legal:string,license:string,sponsored:string,expires:string)=>({title:"Sales Agent",legal,license,sponsored,expires});
// Founder first, then agents with photos, then agents without.
export const team:Agent[]=[
 {name:"Khadeja Kamiti",img:"/images/khadeja.jpg",title:"Founder & Broker",phone:"281-203-7545",email:"Khadeja@naleekproperties.com",badge:"HAR Platinum · 5/5 CER rating based on 7 completed surveys",bio:founderBio},
 {name:"Priscilla Obi",img:"/images/priscilla.jpg",phone:"(301) 852-4493",...sa("Obi, Priscilla","790111-SA","12/10/2026","08/31/2027")},
 {name:"Lache Harper",img:"/images/lache.jpg",phone:"(804) 929-3688",...sa("Harper, Lache","840174-SA","07/21/2026","07/31/2027")},
 {name:"Haley Coleman Adejumo",img:"/images/haley.jpg",phone:"(469) 505-9333",...sa("Coleman Adejumo, Haley Lynette","850854-SA","07/23/2026","04/30/2028")},
 {name:"Olu Ogundeyin",phone:"410-919-3634",...sa("Ogundeyin, Olufunmilola","743425-SA","06/03/2026","04/30/2027")},
 {name:"Ayodeji Bamijoko",phone:"832-692-0154",...sa("Bamijoko, Ayodeji","777427-SA","03/09/2026","01/31/2028")},
 {name:"Folorunsho Lawal",phone:"(281) 948-2831",...sa("Lawal, Folorunsho Nuraen","843936-SA","10/11/2025","10/31/2027")},
 {name:"Victor Ogundeyin",phone:"(404) 428-8165",...sa("Ogundeyin, Victor T","817917-SA","08/20/2026","01/31/2028")},
 {name:"Zainab Kaffo",...sa("Kaffo, Zainab","757218-SA","10/28/2026","03/31/2027")},
];
