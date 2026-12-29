import {useEffect,useState} from "react";
import { useLanguage } from "../language/language-hooks";
import "./academy-pulse.css";
const API=import.meta.env.VITE_API;
export default function AcademyPulse(){
 const {t}=useLanguage();
 const [stats,setStats]=useState(null),[notice,setNotice]=useState("");
 useEffect(()=>{
  const c=new AbortController();
  fetch(API+"/academy/activity",{signal:c.signal}).then(r=>r.ok?r.json():null).then(setStats).catch(()=>{});
  return ()=>c.abort();
 },[]);
 async function share(){
  const url=window.location.origin+"/academy";
  try{
   if(navigator.share){await navigator.share({title:"BlockQuest Academy",url});return;}
   await navigator.clipboard.writeText(url);setNotice(t("Invite link copied."));
  }catch(e){if(e.name!=="AbortError")setNotice(url);}
 }
 return <section className="academy-pulse">
  <div><small>ACADEMY · COMMUNITY PULSE</small><h2>{t("This week at the academy")}</h2>
   <p>{t("Invite a fellow explorer to start a conversation.")}</p></div>
  <div className="academy-pulse-stats">{stats&&[["Explorers",stats.explorers],["Posts",stats.posts],["Reactions",stats.reactions]].map(([label,n])=>
   <div key={label}><strong>{n}</strong><small>{t(label)}</small></div>)}</div>
  <button onClick={share}>{t("Invite explorers")}</button>
  {notice&&<p role="status">{notice}</p>}
 </section>;
}
