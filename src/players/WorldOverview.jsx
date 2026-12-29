import { useLanguage } from "../language/language-hooks";
import ExplorerFigure from "./ExplorerFigure";
import Wardrobe from "./Wardrobe";
export default function WorldOverview({data,busy,onSave}){
 const {t}=useLanguage();
 return <section className="world-overview">
  <div className="overview-figure"><ExplorerFigure player={data.profile}/></div>
  <div><small>EXPLORER LOADOUT</small><h2>{t("Explorer status")}</h2>
   <p>Lv. {data.level} · {t(data.classes[data.profile.classKey].name)} · HP {data.stats.hp} · Power {data.stats.power} · Armor {data.stats.armor}</p>
   <div className="overview-slots">{["head","body","legs","feet","focus","charm","wings","pet","aura"].map(slot=>{
    const item=data.gear.find(g=>g.key===data.profile.equipped[slot]);
    return <span key={slot}>{t(slot)} · {item?t(item.name):t("Empty")}</span>;
   })}</div>
   <details><summary>{t("Manage equipment")}</summary><Wardrobe data={data} busy={busy} onSave={onSave}/></details>
  </div>
 </section>;
}