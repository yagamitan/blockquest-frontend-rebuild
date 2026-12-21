import { accountStorage } from "./accountStorage";
import { useEffect, useState } from "react";
import { Link } from "react-router";
import { useLanguage } from "../language/LanguageContext";
import { useAuth } from "../auth/AuthContext";
import ExplorerFigure from "./ExplorerFigure";
import { createTower, towerAction, FLOORS, skills, relics, events } from "./tower-engine";
import "./tower-quest.css";

const storageKey="blockquest-tower-run-v1";
const rooms={
 combat:["Combat","Fight a tower creature.","⚔"],
 elite:["Elite","A tougher fight with extra gold.","✦"],
 event:["Mystery","Discover a random event.","?"],
 loot:["Treasure","Choose a random reward.","◆"],
 rest:["Sanctuary","Heal or upgrade your attack.","✚"],
 shop:["Merchant","Spend gold on supplies.","◈"],
 boss:["Guardian","Defeat the floor guardian.","♛"]
};
const roomArt={combat:0,elite:2,event:1,loot:3,rest:4,shop:3,boss:5};
const skillArt={flare:"genesis-crystal",aegis:"oracle-crown",venom:"fork-visor",leech:"lucky-dog",surge:"spark-focus",cleave:"aurora-focus",pulse:"block-charm",toxin:"sleepy-block",renew:"harbor-mantle"};
const relicArt={blade:"comet-boots",heart:"genesis-crystal",shield:"harbor-mantle",coin:"oracle-crown",mana:"aurora-focus",flask:"lucky-dog"};
function load(){
 try{
  const s=JSON.parse(accountStorage.getItem(storageKey));
  if(!s || s.version!==1 || !Array.isArray(s.skills)||!Array.isArray(s.options)||!Array.isArray(s.log))return null;
  if(s.phase==="won"){s.floor++;s.phase="route";s.options=["combat","elite"];s.enemy=null;s.room=null;}
  return s;
 }catch{return null;}
}
function newRun(){
 const a=new Uint32Array(1);crypto.getRandomValues(a);return createTower(a[0]);
}
function ItemArt({item}){
 const skill=item.type==="skill",relic=item.type==="relic";
 const icon=skill?skillArt[item.id]:relic?relicArt[item.id]:item.type==="potion"?"block-charm":"lucky-dog";
 return <img className="tower-item-art" src={"/images/gear/"+icon+".webp"} alt=""/>;
}
function itemInfo(item){
 if(item.type==="skill")return skills.find(x=>x.id===item.id);
 if(item.type==="relic")return relics.find(x=>x.id===item.id);
 return item.type==="potion"?{name:"Health Potion",desc:"Restore 15 health in battle."}:{name:"Gold Pouch",desc:"Gain 15 gold."};
}
export default function TowerQuest({inWorld=false}){
 const {t}=useLanguage(),{token}=useAuth();
 const [run,setRun]=useState(load),[confirm,setConfirm]=useState(false),[profile,setProfile]=useState(null);
 useEffect(()=>{
  try{if(run)accountStorage.setItem(storageKey,JSON.stringify(run));}catch{/* storage unavailable */}
 },[run]);
 useEffect(()=>{
  if(!token){setProfile(null);return;}
  const controller=new AbortController();
  fetch(import.meta.env.VITE_API+"/rpg",{headers:{Authorization:"Bearer "+token},signal:controller.signal})
   .then(r=>r.ok?r.json():null).then(d=>setProfile(d?.profile||null)).catch(()=>{});
  return ()=>controller.abort();
 },[token]);
 const act=(type,value)=>setRun(s=>towerAction(s,{type,value}));
 const start=()=>{setRun(newRun());setConfirm(false);};
 const ev=events.find(x=>x.id===run?.event);
 const enemy=run?.enemy;
 const hero=profile||{appearance:{species:"human",style:"swept",skin:"#d9a278",hair:"#302b42"},equipped:{
  head:"apprentice-hood",body:"field-coat",legs:"field-trousers",feet:"field-boots",focus:"spark-focus",charm:"block-charm"}};
 return <section className="tower-page">
  <Link className="tower-back" to={inWorld?"/world":"/arcade"}>← {t(inWorld?"World Hall":"Arcade Hall")}</Link>
  <header className="tower-hero">
   <div><small>BLOCKQUEST · ROGUELIKE</small><h1>{t("Chainspire Tower")}</h1>
    <p>{t("Climb endlessly, choose your path and face a guardian every fourth floor.")}</p>
   </div>
  </header>
  {!run?<div className="tower-panel tower-intro">
   <h2>{t("Begin an expedition")}</h2>
   <p>{t("Choose rooms, fight guardians, collect relics and learn skills. Your run is saved on this device.")}</p>
   <div className="tower-intro-guide">
    {[["Choose a room",1],["Choose an action",2],["Choose a reward",3]].map(([label,art])=>
     <div key={label}><img src={"/images/tower/creature-"+art+".webp"} alt=""/><strong>{t(label)}</strong></div>)}
   </div>
   <button onClick={start}>{t("Start expedition")} →</button>
  </div>:<>
   <div className="tower-hud">
    <div><small>{t("Floor")}</small><strong>{run.floor} / ∞</strong></div>
    <div><small>HP</small><strong>{run.hp} / {run.maxHp}</strong><progress value={run.hp} max={run.maxHp}/></div>
    <div><small>{t("Gold")}</small><strong>{run.gold}</strong></div>
    <div><small>{t("Potions")}</small><strong>{run.potions}</strong></div>
    <div><small>{t("Attack")}</small><strong>{run.attack}</strong></div>
   </div>
   <div className="tower-floor-track" aria-label={t("Floor")}>
    {Array.from({length:FLOORS},(_,i)=>{const floor=Math.floor((run.floor-1)/FLOORS)*FLOORS+i+1;return <span key={floor} className={floor===run.floor?"current":floor<run.floor?"cleared":""}>{floor}</span>;})}
   </div>
   <div className="tower-panel">
    {run.phase==="route"&&<>
     <h2>{t("Choose a room")}</h2>
     <div className="tower-choices">{run.options.map(room=><button className="tower-room" key={room} onClick={()=>act("room",room)}>
      <img className="tower-room-art" src={"/images/tower/creature-"+roomArt[room]+".webp"} alt=""/>
      <span><strong>{t(rooms[room][0])}</strong><small>{t(rooms[room][1])}</small></span>
     </button>)}</div>
    </>}
    {run.phase==="combat"&&<>
     <div className="tower-battle">
      <div className="tower-fighter"><ExplorerFigure player={hero}/><strong>{t("Explorer")}</strong><small>HP {run.hp}/{run.maxHp} · {t("Block")} {run.block}</small></div>
      <span className="tower-versus">VS</span>
      <div className="tower-fighter"><img src={"/images/tower/creature-"+enemy.art+".webp"} alt={t(enemy.name)}/>
       <strong>{t(enemy.name)}</strong><progress value={enemy.hp} max={enemy.maxHp}/>
       <small>HP {enemy.hp}/{enemy.maxHp} · {t("Poison")} {enemy.poison}</small>
      </div>
     </div>
     <p className="tower-intent">{t("Enemy intent")} · {t(enemy.intent==="heavy"?"Heavy attack":"Attack")} {enemy.attack+(enemy.intent==="heavy"?3:0)} · {t("Turn")} {run.turn}</p>
     <h3>{t("Choose an action")} · {t("Mana")} {run.mana}</h3>
     <div className="tower-actions">
      <button onClick={()=>act("combat","strike")}>{t("Strike")} <small>{run.attack} {t("Damage")}</small></button>
      <button onClick={()=>act("combat","guard")}>{t("Guard")} <small>+6 {t("Block")}</small></button>
      <button disabled={!run.potions||run.hp===run.maxHp} onClick={()=>act("combat","potion")}>{t("Use potion")} <small>+{run.relics.includes("flask")?20:15} HP</small></button>
      {run.skills.map(id=>{const skill=skills.find(x=>x.id===id);return skill&&<button key={id} disabled={run.mana<skill.cost} onClick={()=>act("combat",id)}>
       {t(skill.name)} <small>{skill.cost} {t("Mana")} · {t(skill.desc)}</small></button>;})}
     </div>
    </>}
    {run.phase==="event"&&ev&&<>
     <img className="tower-event-art" src="/images/tower/creature-3.webp" alt=""/>
     <h2>{t(ev.name)}</h2><p>{t(ev.desc)}</p>
     <div className="tower-actions">{ev.choices.map((c,i)=><button key={c.effect} disabled={(c.effect==="power"&&run.gold<12)||(c.effect==="snack"&&!run.potions)} onClick={()=>act("event",i)}>
      {t(c.label)}{c.effect==="risk"&&<small>50% +20 {t("Gold")} / 50% −8 HP</small>}
      {c.effect==="snack"&&<small>−1 {t("Potion")} / +18 {t("Gold")}</small>}
     </button>)}</div>
    </>}
    {run.phase==="event-result"&&<>
     <h2>{t("Event resolved")}</h2><p>{t(run.log[0]?.key||"Safe passage")} {run.log[0]?.value||""}</p>
     <button onClick={()=>act("continue")}>{t("Continue")} →</button>
    </>}
    {run.phase==="rest"&&<>
     <img className="tower-event-art" src="/images/tower/creature-4.webp" alt=""/>
     <h2>{t("Sanctuary")}</h2><div className="tower-actions">
      <button onClick={()=>act("rest","heal")}>{t("Restore 18 health")}</button>
      <button onClick={()=>act("rest","upgrade")}>{t("Increase attack by 2")}</button>
     </div>
    </>}
    {(run.phase==="reward"||run.phase==="shop")&&<>
     <h2>{t(run.phase==="shop"?"Tower merchant":"Choose a reward")}</h2>
     <div className="tower-rewards">{run.offers.map((item,i)=>{
      const info=itemInfo(item);return info&&<article key={item.type+(item.id||i)}>
       <ItemArt item={item}/><small>{t(({skill:"Skill",relic:"Relic",potion:"Potion",gold:"Gold"})[item.type])}</small>
       <h3>{t(info.name)}</h3><p>{t(info.desc)}</p>
       <button disabled={run.phase==="shop"?run.gold<item.price:item.type==="skill"&&run.skills.length>=4}
        onClick={()=>act(run.phase==="shop"?"buy":"reward",i)}>
        {run.phase==="shop"?t("Buy")+" · "+item.price:t("Claim")}
       </button>
      </article>;})}</div>
     <button className="tower-secondary" onClick={()=>act(run.phase==="shop"?"leave":"reward","skip")}>{t(run.phase==="shop"?"Leave merchant":"Skip reward")} →</button>
    </>}
    {["won","lost"].includes(run.phase)&&<>
     <h2>{t(run.phase==="won"?"Tower cleared":"Run ended")}</h2>
     <p>{t("Floor")} {run.floor} / {FLOORS}</p><button onClick={start}>{t("Start again")}</button>
    </>}
   </div>
   <div className="tower-inventory">
    <div className="tower-panel"><h3>{t("Learned skills")} {run.skills.length}/4</h3>
     {run.skills.map(id=><p key={id}>{t(skills.find(x=>x.id===id)?.name||id)}</p>)}
    </div>
    <div className="tower-panel"><h3>{t("Relics")}</h3>
     {run.relics.length?run.relics.map(id=><p key={id}>{t(relics.find(x=>x.id===id)?.name||id)}</p>):<p>{t("No relics yet")}</p>}
    </div>
    <div className="tower-panel"><h3>{t("Run log")}</h3>
     {run.log.map((entry,i)=><p key={i}>{t(entry.key)} {entry.value??""}</p>)}
    </div>
   </div>
   {confirm?<div className="tower-panel"><p>{t("Discard this run and start again?")}</p>
    <button onClick={start}>{t("Confirm")}</button> <button className="tower-secondary" onClick={()=>setConfirm(false)}>{t("Cancel")}</button>
   </div>:!["won","lost"].includes(run.phase)&&<button className="tower-secondary" onClick={()=>setConfirm(true)}>{t("Restart run")}</button>}
  </>}
 </section>;
}
