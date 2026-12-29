import {useCallback,useEffect,useState} from "react";
import { useAuth } from "../auth/auth-context";
import { useLanguage } from "../language/language-hooks";
const api=import.meta.env.VITE_API;
export default function WorldGoals(){
 const {token}=useAuth(),{t}=useLanguage();
 const [data,setData]=useState(null),[error,setError]=useState(""),[busy,setBusy]=useState(false);
 const load=useCallback(async()=>{
  if(!token)return;
  const r=await fetch(api+"/world-adventures/goals",{headers:{Authorization:"Bearer "+token}});
  if(!r.ok)throw Error("Could not load achievements.");
  setData(await r.json());
 },[token]);
 useEffect(()=>{load().catch(e=>setError(e.message));},[load]);
 async function equip(title){
  setBusy(true);setError("");
  try{
   const r=await fetch(api+"/world-adventures/title",{method:"POST",headers:{Authorization:"Bearer "+token,"Content-Type":"application/json"},body:JSON.stringify({title})});
   if(!r.ok)throw Error(await r.text());
   await load();
  }catch(e){setError(e.message);}finally{setBusy(false);}
 }
 if(!token)return null;
 return <section className="world-goals"><header><small>CHAINBOUND · ACHIEVEMENTS</small><h2>{t("Explorer achievements")}</h2>
  <p>{t("Complete expeditions to unlock titles. Daily patrol resets at 00:00 UTC.")}</p>
  {data?.title&&<strong>{t("Equipped title")} · {t(data.title)}</strong>}</header>
  {error&&<p role="alert">{error}</p>}
  <div className="world-goals-grid">{data?.goals.map(g=><article key={g.id}>
   <img src={"/images/monsters/"+g.art+".webp"} alt=""/>
   <div><small>{t(g.daily?"Daily goal":"Achievement")}</small><h3>{t(g.name)}</h3><p>{t(g.title)} · {g.progress}/{g.target}</p>
    <progress value={g.progress} max={g.target}/>
    <button disabled={busy||!g.unlocked||data.title===g.title} onClick={()=>equip(g.title)}>
     {t(data.title===g.title?"Equipped":g.unlocked?"Equip title":"Locked")}
    </button></div>
  </article>)}</div>
 </section>;
}
