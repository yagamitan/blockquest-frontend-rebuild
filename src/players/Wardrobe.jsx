import {useEffect,useState} from "react";
import {Link} from "react-router";
import { useLanguage } from "../language/language-hooks";
import ExplorerFigure from "./ExplorerFigure";
import {GearPicture} from "./CompanionGear";
import "./wardrobe.css";

const slots=["head","body","legs","feet","focus","charm","wings","pet","aura"];
export default function Wardrobe({data,onSave,busy}) {
 const {t}=useLanguage();
 const [selected,setSelected]=useState({}),[slot,setSlot]=useState("body");
 useEffect(()=>{setSelected({...data.profile.equipped});},[data.profile.equipped]);
 const original=data.profile.equipped;
 const changed=slots.some(s=>(selected[s]||"")!==(original[s]||""));
 const items=data.gear.filter(g=>g.slot===slot && data.profile.owned.includes(g.key));
 function choose(key){setSelected(s=>({...s,[slot]:key}));}
 function clear(){setSelected(s=>{const n={...s};delete n[slot];return n;});}
 return <section className="wardrobe">
  <h2>{t("Personal wardrobe")}</h2>
  <p>{t("Preview owned equipment on each slot. Save when your outfit is ready.")}</p>
  <div className="wardrobe-layout">
   <div className="wardrobe-stage"><ExplorerFigure player={{...data.profile,equipped:selected}}/>
    <small>{t("Live outfit preview")}</small></div>
   <div>
    <div className="wardrobe-slots">{slots.map(s=><button key={s} aria-pressed={s===slot} onClick={()=>setSlot(s)}>
      {t(s)} <span>{selected[s]?"●":"○"}</span></button>)}</div>
    <h3>{t(slot)} · {t("Owned equipment")}</h3>
    <div className="wardrobe-items">
     <button aria-pressed={!selected[slot]} onClick={clear}>{t("Remove equipment")}</button>
     {items.map(g=><button key={g.key} aria-pressed={selected[slot]===g.key} onClick={()=>choose(g.key)}>
      <GearPicture item={g.key}/><span>{t(g.name)}<small>{t(g.rarity)}</small></span></button>)}
    </div>
    {!items.length&&<p>{t("No owned items in this slot yet.")} <Link to="/shop">{t("Visit shop")}</Link></p>}
    <div className="wardrobe-actions">
     <button onClick={()=>setSelected({})}>{t("Remove all")}</button>
     <button disabled={!changed||busy||data.profile.battle?.status==="active"} onClick={()=>onSave("loadout",{equipped:selected})}>{t("Save outfit")}</button>
    </div>
    {data.profile.battle?.status==="active"&&<p>{t("Finish the current trial before changing equipment.")}</p>}
   </div>
  </div>
 </section>;
}
