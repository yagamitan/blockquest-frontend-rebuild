import {useState} from "react";
import { useLanguage } from "../language/language-hooks";
import ExplorerFigure from "./ExplorerFigure";
import "./world-battle.css";
const intent=(e,round)=>{
 if(e.behavior==="pulse"&&round%3===0)return "Area pulse";
 if(e.behavior==="drain")return "Mana drain";
 if(e.behavior==="shield"&&round%2===0)return "Raise barrier";
 if(e.behavior==="heal"&&round%3===0)return "Restore allies";
 if(e.behavior==="enrage"&&e.hp<=e.maxHp/2)return "Enraged attack";
 if(e.behavior==="quick"&&round%2===0)return "Quick strike";
 return "Attack";
};
const scenes={
 terrace:"/images/battle-terrace.webp",
 temple:"/images/battle-temple.webp",
 archive:"/images/battle-archive.webp"
};
const terrain={
 terrace:["Spirit Spring","Every third round restores 4 HP to living explorers."],
 temple:["Temple Resonance","Every third round restores 1 MP to living explorers."],
 archive:["Crystal Veil","Every third round grants living explorers 3 ward."]
};
const behavior={drain:"Mana drain",pulse:"Area pulse",attack:"Attack",quick:"Quick strike",shield:"Barrier",heal:"Recovery",enrage:"Enrage below 50% HP"};
export default function WorldBattle({run,me,profile,busy,onMove}){
 const {t}=useLanguage(),[target,setTarget]=useState(0),[effect,setEffect]=useState(null);
 const s=run.state, enemies=s.enemies||[{...s.enemy,art:0,behavior:"attack",shield:0,burn:0}];
 const fighters=s.members.filter(m=>m.status==="accepted"),turn=fighters[s.turn];
 const selected=enemies[target]?.hp>0?target:enemies.findIndex(e=>e.hp>0);
 const player=fighters.find(m=>m.id===me),mana=player?.mana??3;
 const canAct=turn?.id===me && !busy;
 return <section className="world-battle">
  <header><div><small>CHAINBOUND · BATTLEFIELD</small><h2>{t("Round")} {s.round}</h2></div>
   <strong>{t("Turn")} · {turn?.name}</strong></header>
  {terrain[s.scene]&&<div className="battle-terrain"><span aria-hidden="true">✧</span><div><strong>{t(terrain[s.scene][0])}</strong><small>{t(terrain[s.scene][1])}</small></div></div>}
  <div className="battle-timeline" aria-label={t("Turn order")}>
   <strong>{t("Turn order")}</strong>
   {fighters.filter(m=>m.hp>0).map(m=><span key={m.id} className={turn?.id===m.id?"current":""}>{m.name}{m.guard?" · ◈":""}</span>)}
   <span className="enemy-turn">{t("Enemy phase")}</span>
  </div>
  <div className="battle-stage" style={{"--battle-scene": "url("+ (scenes[s.scene]||scenes.terrace) +")"}}>
   <div className="battle-party">{fighters.map(m=><div key={m.id} className={turn?.id===m.id?"is-turn":""}>
    {profile&&m.id===me?<ExplorerFigure player={profile}/>:<span className="battle-ally-icon">{m.name[0].toUpperCase()}</span>}
    <strong>{m.name}</strong>{m.title&&<small>{t(m.title)}</small>}<small>HP {m.hp}/{m.maxHp} · MP {m.mana??3}</small>{m.guard&&<small>{t("Guarding")}</small>}{m.ward>0&&<small>◇ {m.ward}</small>}<progress value={m.hp} max={m.maxHp}/>
   </div>)}</div>
   <div className="battle-foes">{enemies.map((e,i)=><button type="button" key={i} className={"battle-foe "+(selected===i?"is-target":"")} disabled={!e.hp} onClick={()=>setTarget(i)} aria-pressed={selected===i}>
    <img src={"/images/monsters/"+(e.art??0)+".webp"} alt=""/>
    {effect?.target===i&&["strike","skill"].includes(effect.move)&&<span key={effect.id} className={"battle-hit battle-hit--"+effect.move} aria-hidden="true"/>}
    <strong>{t(e.name)}</strong><small>{t("Next action")} · {t(intent(e,s.round))}</small><small>{t(behavior[e.behavior]||"Attack")}{e.shield?" · ◇ "+e.shield:""}{e.burn?" · Burn":""}</small>
    <progress value={e.hp} max={e.maxHp}/><small>HP {e.hp}/{e.maxHp}</small>
   </button>)}</div>
  </div>
  {s.ally&&<aside className="battle-companion"><img src={"/images/npcs/"+s.ally.id+".webp"} alt=""/><div><small>{t("NPC support")}</small><strong>{t(s.ally.name)} · {t(s.ally.ability)}</strong><p>{s.lastAssist&&s.lastAssist.round>=s.round-1?s.lastAssist.message:t("Your companion will assist during the enemy phase.")}</p></div></aside>}
  <div className="battle-feed" aria-live="polite"><strong>{t("Battle log")}</strong>{s.log.slice(-3).map((line,i)=><p key={i}>{line}</p>)}</div>
  <div className="battle-command">
   <div><strong>{t("Battle commands")}</strong><small>MP {mana}/5 · {t(canAct?"Your turn":"Waiting for teammate")}</small></div>
   {[["strike","Strike","+1 MP"],["skill","Arcane skill","−2 MP · Burn"],["guard","Guard","Reduce damage"],["heal","Heal","−2 MP · +18 HP"]].map(([key,label,hint])=>
    <button key={key} disabled={!canAct||((key==="skill"||key==="heal")&&mana<2)||(key==="heal"&&player?.hp===player?.maxHp)}
     onClick={()=>{setEffect({id:Date.now(),move:key,target:selected});onMove(key,selected);}}><strong>{t(label)}</strong><small>{t(hint)}</small></button>)}
  </div>
 </section>;
}