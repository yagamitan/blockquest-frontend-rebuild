import WorldDialogue from "./WorldDialogue";
import WorldExpeditions from "./WorldExpeditions";
import WorldOverview from "./WorldOverview";
import TowerQuest from "./TowerQuest";
import ChronicleGame from "./ChronicleGame";
import CharacterPresets from "./CharacterPresets";
import { LocalText } from "../language/LanguageContext";
import { useLanguage } from "../language/language-hooks";
import VillageExplorer from "./VillageExplorer";
import DuelHall from "./DuelHall";
import "./village.css";
import { useCallback, useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router";
import Wardrobe from "./Wardrobe";
import WorldWindow from "./WorldWindow";
import {GearPicture} from "./CompanionGear";
import { useAuth } from "../auth/auth-context";
import ExplorerFigure from "./ExplorerFigure";
import "./world-hall.css";

const API=import.meta.env.VITE_API;
const defaultAppearance={species:"human",presentation:"neutral",skin:"#d9a278",hair:"#302b42",style:"swept",build:"average"};
const labels={head:"Head",body:"Body",legs:"Legs",feet:"Feet",focus:"Arcane focus",charm:"Charm",wings:"Wings",pet:"Pet",aura:"Aura"};
const spellLabels={pulse:"Arcane pulse",skill:"Class skill",prism:"Prism Wave",guard:"Guard",restore:"Recovery packet"};
const marks={
  head:"M8 23 Q8 6 24 6 Q40 6 40 23 L35 34 L31 22 L17 22 L13 34Z",
  body:"M15 8 L24 13 L33 8 L44 19 L37 27 L33 23 L35 42 H13 L15 23 L11 27 L4 19Z",
  legs:"M12 7 H36 L39 42 H26 L24 23 L21 42 H9Z",
  feet:"M10 9 H22 V32 L25 39 H5 L8 30Z M28 9 H40 L41 30 L45 39 H27Z",
  focus:"M24 3 L40 21 L24 43 L8 21Z M8 21 H40 M24 3 V43",
  charm:"M17 8 Q24 0 31 8 L29 15 L40 25 L24 43 L8 25 L19 15Z",
};
function GearMark({slot}) {
  return <div className={"gear-mark gear-mark--"+slot} aria-hidden="true">
    <svg viewBox="0 0 48 48"><path d={marks[slot] || "M10 5 H38 V43 H10Z M16 14 H32 M16 21 H32"}
      fill="#4d9e9b" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round"/></svg>
  </div>;
}
function GuardianScene({player,stage,hp,maxHp,enemyHp,enemyMax}) {
  return <div className="guardian-scene">
    <div className="guardian-hero"><ExplorerFigure player={player}/><span><LocalText>Explorer</LocalText></span>
      <progress value={hp} max={maxHp} aria-label="Explorer health"/></div>
    <svg className="guardian-symbol" viewBox="0 0 180 180" aria-hidden="true">
      <defs><radialGradient id="guardian-core"><stop stopColor="#fff3bc"/><stop offset=".4" stopColor="#c784ff"/><stop offset="1" stopColor="#633c9c"/></radialGradient></defs>
      <circle cx="90" cy="90" r="76" fill="none" stroke="#9fcfca" strokeWidth="2" strokeDasharray="5 9"/>
      <circle cx="90" cy="90" r="61" fill="none" stroke="#dfb86e" strokeWidth="3"/>
      <path d={stage===0?"M90 30 L126 85 90 148 54 85Z":stage===1?"M90 24 L147 57 147 119 90 152 33 119 33 57Z":"M90 20 L110 57 153 65 123 98 130 143 90 123 50 143 57 98 27 65 70 57Z"}
        fill="url(#guardian-core)" stroke="#f2d89a" strokeWidth="3"/>
      <path d="M66 83 L82 90 M114 83 L98 90 M79 107 Q90 99 101 107" fill="none" stroke="#241d42" strokeWidth="5" strokeLinecap="round"/>
    </svg>
    <div className="guardian-health"><span><LocalText>Guardian</LocalText></span><progress value={enemyHp} max={enemyMax} aria-label="Guardian health"/></div>
  </div>;
}

export function WorldBanner() {
  const {token}=useAuth();
  const [player,setPlayer]=useState(null);
  useEffect(()=>{
    if (!token) {setPlayer(null); return;}
    const controller=new AbortController();
    fetch(API+"/rpg",{headers:{Authorization:"Bearer "+token},signal:controller.signal})
      .then(r=>r.ok?r.json():null).then(data=>setPlayer(data?.profile || null)).catch(()=>{});
    return ()=>controller.abort();
  },[token]);
  return <section className="world-banner">
    <div><p className="feature-kicker"><LocalText>BLOCKQUEST · WORLD GATE</LocalText></p>
      <h2><LocalText>Enter the Chainbound World</LocalText></h2>
      <p><LocalText>Meet the realms, customize your explorer and challenge the network guardians.</LocalText></p>
      <Link className="world-link" to="/world"><LocalText>Open world hall →</LocalText></Link>
    </div>
    <ExplorerFigure player={player || {appearance:defaultAppearance}}/>
  </section>;
}

export default function WorldHall({initialTab="world"}) {
  const {token}=useAuth();
  const {t}=useLanguage();
  const [data,setData]=useState(null), [draft,setDraft]=useState(null);
  const [params,setParams]=useSearchParams();
  const [tab,setTab]=useState(initialTab), [filter,setFilter]=useState("all");
  const [message,setMessage]=useState(""), [busy,setBusy]=useState(false);
  const [error,setError]=useState("");
  useEffect(()=>{const requested=params.get("tab");setTab(["world","chronicle","forge","status","wardrobe","armory","window","arena","duels","expeditions","tower"].includes(requested)?requested:initialTab);},[initialTab,params]);
  const visit=useCallback(async place=>{
    if(!token) return;
    try {
      const response=await fetch(API+"/world-arena/visit",{method:"POST",headers:{Authorization:"Bearer "+token,"Content-Type":"application/json"},body:JSON.stringify({place})});
      if(!response.ok) throw Error("Location could not be saved. Reopen the world to retry.");
      const result=await response.json();
      setData(d=>d?{...d,profile:{...d.profile,...result}}:d);
    } catch(e) {setError(e.message);}
  },[token]);
  function accept(next) {
    setData(next);
    setDraft({appearance:{...next.profile.appearance},classKey:next.profile.classKey});
  }
  async function reload() {
    if (!token) return;
    const response=await fetch(API+"/rpg",{headers:{Authorization:"Bearer "+token}});
    if (!response.ok) throw Error("Could not load your explorer. Please log in again.");
    accept(await response.json());
  }
  useEffect(()=>{
    setData(null); setDraft(null); setError(""); setMessage("");
    if (!token) return;
    const controller=new AbortController();
    fetch(API+"/rpg",{headers:{Authorization:"Bearer "+token},signal:controller.signal})
      .then(r=>{if(!r.ok) throw Error("Could not load your explorer. Please log in again."); return r.json();})
      .then(accept).catch(e=>{if(e.name!=="AbortError") setError(e.message);});
    return ()=>controller.abort();
  },[token]);
  async function act(action,value) {
    if (!token || busy) return;
    setBusy(true); setError(""); setMessage("");
    try {
      const response=await fetch(API+"/rpg/action",{method:"POST",
        headers:{Authorization:"Bearer "+token,"Content-Type":"application/json"},
        body:JSON.stringify({action,value})});
      if (!response.ok) {
        const text=await response.text();
        if(response.status===409) await reload();
        throw Error(text || "Action failed.");
      }
      const next=await response.json();
      accept(next); setMessage(next.message);
      window.dispatchEvent(new Event("blockquest-player-updated"));
    } catch(e) {setError(e.message);} finally {setBusy(false);}
  }
  async function enterWildEncounter(){
    if(!token||busy)return;
    setBusy(true);setError("");
    const headers={Authorization:"Bearer "+token,"Content-Type":"application/json"};
    try{
      const created=await fetch(API+"/world-adventures",{method:"POST",headers,body:JSON.stringify({mode:"field"})});
      if(!created.ok)throw Error(await created.text());
      const run=await created.json();
      const started=await fetch(API+"/world-adventures/"+run.id,{method:"POST",headers,body:JSON.stringify({action:"start"})});
      if(!started.ok)throw Error(await started.text());
      setTab("expeditions");setParams({tab:"expeditions",run:run.id});
    }catch(e){setError(e.message);}finally{setBusy(false);}
  }
  const profile=data?.profile;
  const active=profile?.battle?.status==="active";
  const figure=draft && tab==="forge" ? {...profile,appearance:draft.appearance} : profile || {appearance:defaultAppearance};
  const change=(key,value)=>setDraft(d=>({...d,appearance:{...d.appearance,[key]:value}}));
  const items=data?.gear || [];
  const battle=profile?.battle;
  return <section className="feature-page world-page">
    <header className="world-heading">
      <p className="feature-kicker"><LocalText>BLOCKQUEST · CHAINBOUND WORLD</LocalText></p>
      <h1><LocalText>World Hall</LocalText></h1>
      <p><LocalText>From Genesis Harbor to the Validator Citadel, explore the world behind the lessons.</LocalText></p>
    </header>
    <div className="world-tabs" aria-label="World sections">
      {[["world","World map"],["expeditions","Expeditions & party"],["tower","Endless tower"],["chronicle","Story cards"],["forge","Character forge"],["status","Explorer status"],["wardrobe","Equipment vault"],["armory","Armory"],["window","World window"],["arena","Guardian trials"],["duels","Arena & rankings"]].map(([key,label])=>
        <button key={key} aria-pressed={tab===key} onClick={()=>{setTab(key);setParams({tab:key});setMessage("");setError("");}}>{t(label)}</button>)}
    </div>
    {!token && <div className="world-notice"><Link to="/login"><LocalText>Log in</LocalText></Link> to save your character and enter trials.</div>}
    {error && <p role="alert">{error} <button onClick={()=>reload().catch(e=>setError(e.message))}>{t("Reload")}</button></p>}
    {message && <p className="world-notice" role="status">{message}</p>}
    {token && !data && !error && <p><LocalText>Loading your explorer...</LocalText></p>}
    {tab==="world" && <>
     <div className="world-dashboard">
      {!token || data ? <VillageExplorer profile={profile} onVisit={visit} onEncounter={token?enterWildEncounter:undefined} encounterBusy={busy} onSection={key=>{setTab(key);setParams({tab:key});}}/> : <p>Loading village...</p>}
      {data ? <WorldOverview data={data} busy={busy} onSave={act}/> : !token && <aside className="world-guest-guide">
       <img src="/images/mr-b.png" alt="Mr. B"/>
       <div><small>GUILD GUIDE</small><h2>Mr. B’s guide</h2>
       <p>Log in to save your explorer, equip gear and join expeditions with friends.</p>
       <Link className="world-link" to="/login">{t("Log in")} →</Link></div>
      </aside>}
     </div>
     <div className="world-activity-links">
      {[[ "expeditions","Wilds, quests & dungeons"],["tower","Endless tower"],["chronicle","Story chronicle"],["duels","Arena & rankings"]].map(([key,label])=><button key={key} onClick={()=>{setTab(key);setParams({tab:key});}}>{t(label)} →</button>)}
     </div>
     <div className="world-social-grid">
      <WorldDialogue onSection={key=>{setTab(key);setParams({tab:key});}}/>
      <WorldWindow token={token}/>
     </div>
    </>}
    {tab==="expeditions" && <WorldExpeditions profile={profile}/>}
    {tab==="tower" && <TowerQuest inWorld/>}
    {tab==="window" && <WorldWindow token={token}/>}
    {tab==="status" && (data ? <section className="world-panel"><h2>{t("Explorer status")}</h2><div className="figure-stage"><ExplorerFigure player={profile}/></div><p>Lv. {data.level} · HP {data.stats.hp} · Power {data.stats.power} · Armor {data.stats.armor}</p><p>{t(data.classes[profile.classKey].name)}</p><button onClick={()=>{setTab("wardrobe");setParams({tab:"wardrobe"});}}>{t("Manage equipment")}</button></section> : <Link to="/login">{t("Log in")}</Link>)}
    {tab==="wardrobe" && (data ? <Wardrobe data={data} busy={busy} onSave={act}/> : <p><Link to="/login">{t("Log in")}</Link></p>)}
    {tab==="chronicle" && <ChronicleGame profile={profile}/>}
    {tab==="duels" && <DuelHall/>}
    {tab==="forge" && (data && draft ? <div className="forge-layout">
      <div className="figure-stage"><ExplorerFigure player={figure}/><strong><LocalText>Live preview</LocalText></strong></div>
      <div className="world-panel"><h2><LocalText>Character appearance</LocalText></h2>
        <CharacterPresets disabled={active} onSelect={preset=>setDraft(preset)}/>
        {["species","presentation","build","style"].map(key=><label key={key}>{t(key[0].toUpperCase()+key.slice(1))}
          <select value={draft.appearance[key]} onChange={e=>change(key,e.target.value)}>
            {data.choices[key==="style"?"styles":key==="build"?"builds":key==="presentation"?"presentations":"species"].map(v=><option key={v} value={v}>{t(v[0].toUpperCase()+v.slice(1))}</option>)}
          </select></label>)}
        {["skin","hair"].map(key=><fieldset className="world-swatches" key={key}><legend>{t(key==="skin"?"Skin color":"Hair color")}</legend>
          {data.choices[key].map(color=><button type="button" key={color} aria-label={key+" "+color}
            aria-pressed={draft.appearance[key]===color} style={{backgroundColor:color}} onClick={()=>change(key,color)}/>)}
        </fieldset>)}
        <label>{t("Face shape")}<select value={draft.appearance.face || "oval"} onChange={e=>change("face",e.target.value)}>
          {(data.choices.faces || ["oval","round","angular"]).map(v=><option key={v} value={v}>{t(v[0].toUpperCase()+v.slice(1))}</option>)}
        </select></label>
        <fieldset className="world-swatches"><legend>{t("Eye color")}</legend>
          {(data.choices.eyeColors || ["#44c9bd","#6389e8","#b47ae8","#e6ad47","#69af69"]).map(color=>
            <button type="button" key={color} aria-label={t("Eye color")+" "+color} aria-pressed={(draft.appearance.eyes || "#44c9bd")===color} style={{backgroundColor:color}} onClick={()=>change("eyes",color)}/>)}
        </fieldset>
        <label>{t("Class")}<select value={draft.classKey} disabled={active} onChange={e=>setDraft({...draft,classKey:e.target.value})}>
          {Object.entries(data.classes).map(([key,c])=><option value={key} key={key}>{t(c.name)}</option>)}
        </select></label>
        <p>{t(data.classes[draft.classKey].skill)} · {draft.classKey==="warden"?t("Restores health on use"):draft.classKey==="mage"?t("Returns extra mana"):t("High spell power")}</p>
        <button disabled={busy} onClick={()=>act("customize",draft)}>{t("Save character")}</button>
        <p className="world-stats">HP {data.stats.hp} · Power {data.stats.power} · Armor {data.stats.armor}</p>
        <button onClick={()=>{setTab("wardrobe");setParams({tab:"wardrobe"});}}>{t("Manage equipment")}</button>
      </div>
    </div> : <p><LocalText>Log in to customize your explorer.</LocalText></p>)}
    {tab==="armory" && (data ? <>
      <div className="world-panel"><h2>{t("Armory & inventory")}</h2>
        <p>{t("Equip one item per slot. Gear changes your appearance and trial stats.")}</p>
        {data.pending>0 && <button disabled={busy} onClick={()=>act("claim")}>Claim {data.pending} level reward(s)</button>}
        <p>Recovery packets: {profile.cards.restore} · Spell scrolls: {profile.cards.scroll}</p>
        <button disabled={busy || active || !profile.cards.scroll || profile.learned.includes("prism")} onClick={()=>act("learn","prism")}>{t("Learn Prism Wave")}</button>
      </div>
      <div className="world-tabs">{["all",...Object.keys(labels),"cards"].map(k=><button key={k} aria-pressed={filter===k} onClick={()=>setFilter(k)}>{t(labels[k] || k)}</button>)}</div>
      <div className="world-locations">
        {items.filter(g=>filter==="all" || filter===g.slot).map(g=><article key={g.key} className="world-location">
          <div className="world-gear-art"><GearPicture item={g.key}/></div>
          <small>{t(g.rarity)} · {t(labels[g.slot])}</small><h3>{t(g.name)}</h3>
          <p>{["hp","power","armor"].filter(k=>g[k]).map(k=>"+"+g[k]+" "+k).join(" · ")}</p>
          {profile.equipped[g.slot]===g.key ? <span><LocalText>Equipped</LocalText></span> : profile.owned.includes(g.key)
            ? <button disabled={busy || active} onClick={()=>act("equip",g.key)}>{t("Equip")}</button>
            : <button disabled={busy} onClick={()=>act("buy",g.key)}>{t("Buy")} · {g.gems ? g.gems+" gems" : g.cost+" "+t("coins")}</button>}
        </article>)}
        {(filter==="all" || filter==="cards") && data.cards.map(c=><article key={c.key} className="world-location">
          <GearMark slot="card"/><small>{t("Ability card")}</small><h3>{t(c.name)}</h3><p>{t(c.description)}</p>
          <button disabled={busy} onClick={()=>act("buy",c.key)}>{t("Buy")} · {c.cost} {t("coins")}</button>
        </article>)}
      </div>
    </> : <p><LocalText>Log in to use the armory.</LocalText></p>)}
    {tab==="arena" && (data ? <>
      {battle && battle.status==="active" ? <div className="world-panel battle-panel">
        <p className="feature-kicker">{data.enemies[battle.stage].location} · TURN {battle.turn+1}</p>
        <h2>{data.enemies[battle.stage].name}</h2>
        <GuardianScene player={profile} stage={battle.stage} hp={battle.hp} maxHp={data.stats.hp}
          enemyHp={battle.enemyHp} enemyMax={data.enemies[battle.stage].hp}/>
        <div className="battle-status"><strong>Explorer · {battle.hp} / {data.stats.hp} HP</strong>
          <strong>Guardian · {battle.enemyHp} / {data.enemies[battle.stage].hp} HP</strong>
          <span>Mana {battle.mana} / 5</span></div>
        <div className="world-tabs">{["pulse","skill","prism","guard","restore"].filter(k=>k!=="prism" || profile.learned.includes("prism")).map(k=>
          <button key={k} disabled={busy || ((k==="skill" || k==="prism") && battle.mana<2) || (k==="restore" && !profile.cards.restore)}
            onClick={()=>act("turn",k)}>{k==="skill" ? data.classes[profile.classKey].skill : spellLabels[k]}</button>)}</div>
        <div className="battle-log">{battle.log.map((line,i)=><p key={i}>{line}</p>)}</div>
        <button disabled={busy} onClick={()=>act("leave")}>{t("Leave trial")}</button>
      </div> : <>
        {battle && <p className="world-notice">{battle.status==="won"?t("Trial cleared."):t("Trial failed. You can try again.")}</p>}
        <div className="world-locations">{data.enemies.map((enemy,i)=><article className="world-location" key={enemy.name}>
          <small>{enemy.location}</small><h3>{enemy.name}</h3><p>{enemy.hp} guardian HP</p>
          <button disabled={busy || (i>0 && !profile.cleared.includes(i-1))} onClick={()=>act("start",i)}>
            {i>0 && !profile.cleared.includes(i-1)?t("Locked"):t("Start trial")}</button>
        </article>)}</div>
      </>}
    </> : <p><LocalText>Log in to enter guardian trials.</LocalText></p>)}
    <p><Link to="/"><LocalText>← Back to learning</LocalText></Link></p>
  </section>;
}
