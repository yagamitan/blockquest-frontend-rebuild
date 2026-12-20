import { useLanguage } from "../language/LanguageContext";
import { useEffect, useState } from "react";
import ExplorerFigure from "./ExplorerFigure";
import GemWallet from "./GemWallet";
import {GearPicture} from "./CompanionGear";
import GearArt, { sets } from "./GearArt";
import "./gear-market.css";

export default function GearMarket({ token }) {
 const {t}=useLanguage();
 const [data,setData]=useState(null),[preview,setPreview]=useState(null);
 const [filter,setFilter]=useState("All"),[message,setMessage]=useState(""),[busy,setBusy]=useState(false);
 useEffect(()=>{
  if(!token)return;
  const c=new AbortController();
  fetch(import.meta.env.VITE_API+"/rpg",{headers:{Authorization:"Bearer "+token},signal:c.signal})
   .then(r=>{if(!r.ok)throw Error("Could not load equipment.");return r.json();})
   .then(setData).catch(e=>{if(e.name!=="AbortError")setMessage(e.message);});
  return ()=>c.abort();
 },[token]);
 async function act(action,value) {
  setBusy(true);setMessage("");
  try {
   const r=await fetch(import.meta.env.VITE_API+"/rpg/action",{method:"POST",headers:{Authorization:"Bearer "+token,"Content-Type":"application/json"},body:JSON.stringify({action,value})});
   if(!r.ok)throw Error(await r.text());
   const next=await r.json();setData(next);setMessage(next.message);setPreview(null);
   window.dispatchEvent(new Event("blockquest-player-updated"));
  }catch(e){setMessage(e.message);}finally{setBusy(false);}
 }
 if(!token)return null;
 const setName=key=>Object.keys(sets).find(n=>sets[n].includes(key));
 const profile=data?.profile;
 const shown=preview&&profile?{...profile,equipped:{...profile.equipped,[preview.slot]:preview.key}}:profile;
 return <section className="gear-market">
  <h2>{t("Equipment Forge")}</h2><p>{t("Collect armor, focus weapons and charms. Equip pieces from a set to unlock combat bonuses.")}</p>
  {message&&<p role="status">{message}</p>}
  {!data?<p>{t("Loading equipment…")}</p>:<>
   <GemWallet token={token} balance={data.gems}/>
   <div className="gear-stage"><ExplorerFigure player={shown}/><div>
    <h3>{preview?t("Preview on character")+": "+t(preview.name):t("Your explorer")}</h3>
    <p>HP {data.stats.hp} · Power {data.stats.power} · Armor {data.stats.armor}</p>
    {Object.entries(sets).map(([name,keys])=>{
     const count=keys.filter(k=>Object.values(shown.equipped).includes(k)).length;
     return <p key={name}><strong>{t(name)} · {count}/{keys.length}</strong><br/>{t("2 pieces: +2 armor · 3 pieces: +5 power")}</p>;
    })}
    {preview&&<button onClick={()=>setPreview(null)}>{t("Close preview")}</button>}
   </div></div>
   <div className="gear-filters">{["All","head","body","legs","feet","focus","charm","wings","pet","aura","Owned"].map(s=>
    <button key={s} aria-pressed={filter===s} onClick={()=>setFilter(s)}>{t(s)}</button>)}</div>
   <div className="gear-grid">{data.gear.filter(g=>filter==="All"||g.slot===filter||(filter==="Owned"&&profile.owned.includes(g.key))).map(g=>{
    const owned=profile.owned.includes(g.key), equipped=profile.equipped[g.slot]===g.key;
    return <article className="gear-card" key={g.key}>
     <GearPicture item={g.key}/><small>{t(g.rarity)} · {t(g.slot)}</small><h3>{t(g.name)}</h3>
     <p>{[g.hp&&`+${g.hp} HP`,g.power&&`+${g.power} Power`,g.armor&&`+${g.armor} Armor`].filter(Boolean).join(" · ")}</p>
     {g.gems>0&&<p className="gear-gem">◆ {g.gems} gems</p>}
     {setName(g.key)&&<p className="gear-set">{t(setName(g.key))} Set</p>}
     <button onClick={()=>setPreview(g)}>{t("Preview on character")}</button>
     <button disabled={busy||equipped} onClick={()=>act(owned?"equip":"buy",g.key)}>{equipped?t("Equipped"):owned?t("Equip"):data.admin?t("Unlock"):g.gems ? t("Buy")+" · "+g.gems+" gems" : t("Buy")+" · "+g.cost+" "+t("coins")}</button>
    </article>;
   })}</div>
   <h3>{t("Skills & spell scrolls")}</h3>
   <p>{t("Class skill")}: {t(data.classes[profile.classKey]?.skill)}. {t("Change class in World Hall.")}</p>
   {data.cards.map(c=><div className="gear-card" key={c.key}><strong>{t(c.name)}</strong><p>{t(c.description)}</p>
    <button disabled={busy} onClick={()=>act("buy",c.key)}>{t("Buy")} · {c.cost} {t("coins")}</button>
    {c.key==="scroll"&&<button disabled={busy||!profile.cards.scroll||profile.learned.includes("prism")} onClick={()=>act("learn","prism")}>{t("Learn Prism Wave")}</button>}
   </div>)}
  </>}
 </section>;
}
