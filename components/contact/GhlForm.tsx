import GhlEmbed from "./GhlEmbed";
import s from "./ghl.module.css";
const html=`<iframe
    src="https://api.leadconnectorhq.com/widget/form/e4BvgcYaknkRRvT1Mtnr"
    style="width:100%;height:100%;border:none;border-radius:4px"
    id="inline-e4BvgcYaknkRRvT1Mtnr"
    data-layout="{'id':'INLINE'}"
    data-trigger-type="alwaysShow"
    data-trigger-value=""
    data-activation-type="alwaysActivated"
    data-activation-value=""
    data-deactivation-type="neverDeactivate"
    data-deactivation-value=""
    data-form-name="Naleek form"
    data-height="705"
    data-layout-iframe-id="inline-e4BvgcYaknkRRvT1Mtnr"
    data-form-id="e4BvgcYaknkRRvT1Mtnr"
    data-cookie-consent="true"
    data-cookie-consent-provider="auto"
    title="Naleek form"
></iframe>`;
export default function GhlForm({subject}:{subject?:string}){return <>
 {subject&&<p>You are asking about: <strong>{subject}</strong></p>}
 <GhlEmbed className={s.form} html={html}/></>}
