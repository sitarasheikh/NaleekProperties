import GhlEmbed from "./GhlEmbed";
import s from "./ghl.module.css";
const html=`<iframe src="https://api.leadconnectorhq.com/widget/booking/AkhpqtTZrFl5nDNr91qZ" allow="payment" style="width: 100%;border:none;overflow: hidden;" scrolling="no" id="AkhpqtTZrFl5nDNr91qZ_1798722338949" title="Schedule a meeting"></iframe>`;
export default function GhlCalendar(){return <GhlEmbed className={s.calendar} html={html}/>}
