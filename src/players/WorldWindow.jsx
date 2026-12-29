import {useEffect,useState} from "react";
import { useLanguage } from "../language/language-hooks";
import {Link} from "react-router";
import "./wardrobe.css";
const api=import.meta.env.VITE_API;
export default function WorldWindow({token}) {
 const {t}=useLanguage();
 const [feed,setFeed]=useState(null),[body,setBody]=useState(""),[kind,setKind]=useState("chat"),[error,setError]=useState(""),[busy,setBusy]=useState(false);
 useEffect(()=>{
  if(!token)return;
  let live=true,controller=new AbortController(),timer;
  async function poll(){
   try{const r=await fetch(api+"/world-arena/window",{headers:{Authorization:"Bearer "+token},signal:controller.signal});
    if(!r.ok)throw Error("World window unavailable.");const next=await r.json();if(live){setFeed(next);setError("");}
   }catch(e){if(live&&e.name!=="AbortError")setError(e.message);}
   if(live)timer=setTimeout(poll,4000);
  }
  poll();return ()=>{live=false;controller.abort();clearTimeout(timer);};
 },[token]);
 async function send(event){
  event.preventDefault();if(!body.trim()||busy)return;setBusy(true);
  try{const r=await fetch(api+"/world-arena/window",{method:"POST",headers:{Authorization:"Bearer "+token,"Content-Type":"application/json"},body:JSON.stringify({kind,body})});
   if(!r.ok)throw Error(await r.text());setBody("");setError("");
  }catch(e){setError(e.message);}finally{setBusy(false);}
 }
 async function remove(id){
  try{const r=await fetch(api+"/world-arena/window/"+id,{method:"DELETE",headers:{Authorization:"Bearer "+token}});
   if(!r.ok)throw Error("Could not remove message.");setFeed(f=>({...f,messages:f.messages.filter(m=>m.id!==id),announcements:f.announcements.filter(m=>m.id!==id)}));
  }catch(e){setError(e.message);}
 }
 if(!token)return <section className="world-window"><header><small>GUILD COMMUNICATIONS</small><h2>{t("World window")}</h2></header><p><Link to="/login">{t("Log in")}</Link> {t("to join the world window.")}</p></section>;
 const entry=m=><li key={m.id}><span className="world-message-avatar" aria-hidden="true">{m.username.slice(0,1).toUpperCase()}</span><div><strong>{m.username}</strong> <time dateTime={m.created_at}>{new Date(m.created_at).toLocaleString()}</time><p>{m.body}</p>
  {feed?.admin&&<button onClick={()=>remove(m.id)}>{t("Remove")}</button>}</div></li>;
 return <section className="world-window"><header><small>CHAINBOUND · GUILD COMMUNICATIONS</small><h2>{t("World window")}</h2></header>
  <div className="world-window__columns"><div><h3>{t("Announcements")}</h3>
   <ul>{feed?.announcements.map(entry)}</ul>{feed&&!feed.announcements.length&&<p>{t("No announcements yet.")}</p>}</div>
   <div><h3>{t("Explorer chat")}</h3><ul className="world-window__messages">{feed?.messages.map(entry)}</ul>
    {feed&&!feed.messages.length&&<p>{t("Be the first to say hello.")}</p>}</div></div>
  <form onSubmit={send}>
   {feed?.admin&&<select value={kind} onChange={e=>setKind(e.target.value)}><option value="chat">{t("Chat")}</option><option value="announcement">{t("Announcement")}</option></select>}
   <input value={body} maxLength={300} onChange={e=>setBody(e.target.value)} placeholder={t("Write a message…")} aria-label={t("World message")}/>
   <button disabled={busy||!body.trim()}>{t("Send")}</button>
  </form>{error&&<p role="alert">{error}</p>}
 </section>;
}
