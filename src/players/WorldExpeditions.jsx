import WorldGoals from "./WorldGoals";
import WorldBattle from "./WorldBattle";
import {useCallback,useEffect,useState} from "react";
import { useAuth } from "../auth/auth-context";
import { useLanguage } from "../language/language-hooks";
import {Link,useSearchParams} from "react-router";
import "./world-expeditions.css";

const api=import.meta.env.VITE_API;
const lootNames={"validator-greaves":"Validator Greaves","fork-visor":"Fork Visor","harbor-mantle":"Harbor Mantle","genesis-crystal":"Genesis Crystal","oracle-crown":"Oracle Crown"};
const modes=[
 {id:"field",name:"Wild encounters",desc:"Clear a roaming pack of crystal, fox and serpent creatures.",art:0},
 {id:"dungeon",name:"Dungeon expedition",desc:"Clear three chambers and defeat the Lotus Shell Guardian.",art:2},
 {id:"boss",name:"World boss",desc:"Defeat the Consensus Dragon and its companion in a shared battle.",art:5},
 {id:"story",name:"Story quest",desc:"Choose how to respond to the harbor signal and complete both encounters.",art:3}
];
export default function WorldExpeditions({profile}){
 const {token}=useAuth(),{t}=useLanguage();
 const [params]=useSearchParams();
 const [data,setData]=useState(null),[selected,setSelected]=useState(()=>params.get("run")||""),[name,setName]=useState("");
 const [error,setError]=useState(""),[busy,setBusy]=useState(false),[loot,setLoot]=useState("");
 const headers={Authorization:"Bearer "+token,"Content-Type":"application/json"};
 const refresh=useCallback(async()=>{
  if(!token)return;
  const r=await fetch(api+"/world-adventures",{headers:{Authorization:"Bearer "+token}});
  if(!r.ok)throw Error("Could not load expeditions.");
  const d=await r.json();setData(d);
 },[token]);
 useEffect(()=>{
  if(!token){setData(null);return;}
  let live=true,timer;
  async function poll(){try{await refresh();if(live)setError("");}catch(e){if(live)setError(e.message);}
   if(live)timer=setTimeout(poll,4000);}
  poll();return()=>{live=false;clearTimeout(timer);};
 },[refresh,token]);
 async function send(path,body){
  if(busy)return;setBusy(true);setError("");
  try{
   const r=await fetch(api+"/world-adventures"+path,{method:"POST",headers,body:JSON.stringify(body)});
   if(!r.ok)throw Error(await r.text());
   const run=await r.json();setSelected(run.id);setName("");await refresh();
   if(run.state.phase==="won"){
    if(run.loot_recipients?.includes(data?.me))setLoot(lootNames[run.loot_key]||run.loot_key);
    window.dispatchEvent(new Event("blockquest-player-updated"));
   }
  }catch(e){setError(e.message);await refresh().catch(()=>{});}finally{setBusy(false);}
 }
 const action=(run,action,value,target)=>send("/"+run.id,{action,value,target});
 const run=data?.adventures.find(r=>r.id===selected)||data?.adventures.find(r=>!["closed","won","lost"].includes(r.state.phase));
 const s=run?.state, me=s?.members.find(m=>m.id===data?.me), leader=run?.leader_id===data?.me;
 if(!token)return <section className="expedition-shell"><Link to="/login">{t("Log in")}</Link> to enter expeditions.</section>;
 return <section className="expedition-shell">
  <header><small>CHAINBOUND · EXPEDITIONS</small><h2>{t("World expeditions")}</h2>
   <p>{t("Explore the wilds, enter a dungeon, face a boss or follow a story. Invite up to three explorers to combat expeditions.")}</p></header>
  {error&&<p role="alert">{error}</p>}
  {loot&&<aside className="expedition-reward" role="status"><span>✦</span><div><strong>{t("Equipment found")}</strong><p>{t(loot)} · {t("Added to equipment vault")}</p></div><button onClick={()=>setLoot("")}>×</button></aside>}
  {!!data?.adventures.length&&<div className="expedition-history"><label>Expeditions
   <select value={run?.id||""} onChange={e=>setSelected(e.target.value)}>
    <option value="" disabled>Select an expedition</option>
    {data.adventures.map(r=><option key={r.id} value={r.id}>{r.state.mode} · {r.state.phase} · {r.id.slice(0,6)}</option>)}
   </select></label></div>}
  {s&&<div className="expedition-session">
   <small>{s.mode.toUpperCase()} · {s.phase.toUpperCase()}</small>
   <h3>{s.enemy?.name||t("Expedition lobby")}</h3>
   <p className="quest-objective">{t("Objective")}: {t(modes.find(m=>m.id===s.mode)?.desc||"")} · {t("Status")}: {t(s.phase)}</p>
   <div className="expedition-members">{s.members.map(m=><div key={m.id}>
    <strong>{m.name}{m.id===data.me?" · You":""}</strong><span>{m.status} · HP {m.hp}/{m.maxHp}</span>
    <progress value={m.hp} max={m.maxHp}/></div>)}</div>
   {me?.status==="invited"&&s.phase==="lobby"&&<div className="expedition-actions">
    <button disabled={busy} onClick={()=>action(run,"accept")}>{t("Accept invitation")}</button>
    <button disabled={busy} onClick={()=>action(run,"decline")}>{t("Decline")}</button></div>}
   {s.phase==="lobby"&&leader&&<>
    {s.mode!=="story"&&<form onSubmit={e=>{e.preventDefault();action(run,"invite",name);}}>
     <input value={name} maxLength={80} onChange={e=>setName(e.target.value)} placeholder={t("Explorer username")} required/>
     <button disabled={busy}>Invite</button></form>}
    <button disabled={busy} onClick={()=>action(run,"start")}>{t("Enter encounter")}</button></>}
   {s.phase==="choice"&&leader&&<div className="expedition-actions">
    <p>{t("A signal flashes over the harbor. What will you do?")}</p>
    <button disabled={busy} onClick={()=>action(run,"choice","investigate")}>{t("Investigate the signal")}</button>
    <button disabled={busy} onClick={()=>action(run,"choice","protect")}>{t("Protect the harbor (+2 armor)")}</button></div>}
   {s.phase==="combat"&&<>
    <WorldBattle key={run.id+"-"+s.stage} run={run} me={data.me} profile={profile} busy={busy} onMove={(move,target)=>action(run,"turn",move,target)}/>
   </>}
   {s.phase==="won"&&s.reward&&<aside className="expedition-reward"><span aria-hidden="true">✦</span><div><strong>{t("Expedition complete")}</strong><p>+{s.reward.xp} XP · +{s.reward.coins} {t("Coins")}</p></div></aside>}
   <div className="expedition-log">{s.log.map((line,i)=><p key={i}>{line}</p>)}</div>
   {leader&&s.phase!=="closed"&&<button disabled={busy} onClick={()=>action(run,"close")}>{t("Close expedition")}</button>}
  </div>}
  <WorldGoals/>
  <div className="expedition-modes">{modes.map(m=><article key={m.id} >
   <img className="quest-art" src={"/images/monsters/"+m.art+".webp"} alt=""/><h3>{t(m.name)}</h3><p>{t(m.desc)}</p>
   <button disabled={busy} onClick={()=>send("",{mode:m.id})}>{t("Create expedition")}</button>
  </article>)}</div>
 </section>;
}
