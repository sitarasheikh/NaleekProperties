import s from "./testimonials.module.css";
type R={street:string;role:"Seller"|"Buyer";name?:string;date?:string;text?:string};
const reviews:R[]=[
 {street:"Copper Cliff DR",role:"Seller",name:"Airiel L",date:"Dec 1, 2026",text:"Working with Khadeja was wonderful. She is an excellent communicator and really went the extra mile to make sure all of my questions were promptly answered. I would 100 recommend her "},
 {street:"Coyote Creek DR",role:"Buyer",name:"Haley C",date:"Aug 5, 2026",text:"Just an amazing experience. Khadeja displayed a wealth of knowledge during my real estate transaction. Her attention to details was impeccable, and her dedication to making sure I understood eveything during the process was highly valued. "},
 {street:"San Floro LN",role:"Buyer",name:"VeJanis H",date:"Feb 25, 2026",text:"Khadeja was amazing with her communication, professionalism and knowledge during our home buying process "},
 {street:"Robert Lee Rd",role:"Buyer",name:"Morakinyo A",date:"Nov 25, 2025",text:"She was professional and communicated really well. Highly recommend."},
 {street:"Kellmore CT",role:"Buyer",name:"Harriett P",date:"Aug 26, 2025",text:"We was patient and untested in the hat I needed in a house to call a home Professional "},
 {street:"Bay Gardens DR",role:"Buyer",name:"Adaeze A",date:"Jul 30, 2025",text:"Khadejat is knowledgeable about the real estate business and great to work with. "},
];
export default function Testimonials(){return <section className="wrap"><h2 className={s.head}>Client reviews</h2>
 <p className={s.sub}>Client Experience Ratings for Khadeja Kamiti on HAR.com: 5/5, based on 7 completed surveys.</p>
 <div className={s.list}>{reviews.map(r=><figure key={r.street} className={s.card}>
  <p className={s.stars} role="img" aria-label="5 out of 5 stars">★★★★★ <span>5/5</span></p>
  {r.text&&<blockquote>“{r.text}”</blockquote>}
  <figcaption>{r.name&&<><strong>{r.name}</strong><br/>Posted on {r.date}<br/></>}{r.street} · Represented the {r.role}<br/>Competency 5/5 · Knowledge 5/5 · Communication 5/5 · Experience 5/5</figcaption>
 </figure>)}</div></section>}
