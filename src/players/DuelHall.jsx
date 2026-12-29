import { useCallback, useEffect, useState } from "react";
import { useAuth } from "../auth/auth-context";
import ExplorerFigure from "./ExplorerFigure";
import TeamArena from "./TeamArena";
const API=import.meta.env.VITE_API;

export default function DuelHall() {
  const {token}=useAuth();
  const [section,setSection]=useState("teams"),[ranks,setRanks]=useState([]),[me,setMe]=useState(null);
  const [duels,setDuels]=useState([]),[error,setError]=useState(""),[busy,setBusy]=useState(false);
  const request=useCallback(async (path,body)=>{
    const response=await fetch(API+"/world-arena"+path,{method:body?"POST":"GET",
      headers:{Authorization:"Bearer "+token,"Content-Type":"application/json"},...(body?{body:JSON.stringify(body)}:{})});
    if(!response.ok) throw Error(await response.text() || "Arena unavailable.");
    return response.json();
  },[token]);
  const refresh=useCallback(async()=>{
    if(!token) return;
    const [ranking,matches]=await Promise.all([request("/rankings"),request("/duels")]);
    setRanks(ranking.players);setMe(ranking.me);setDuels(matches);
  },[token,request]);
  useEffect(()=>{
    if(!token) return;
    let alive=true;
    const poll=()=>refresh().catch(e=>{if(alive)setError(e.message);});
    poll();const timer=setInterval(poll,5000);
    return ()=>{alive=false;clearInterval(timer);};
  },[token,refresh]);
  async function act(path,body) {
    setBusy(true);setError("");
    try {await request(path,body);await refresh();} catch(e){setError(e.message);} finally {setBusy(false);}
  }
  return <section className="duel-hall">
    <div className="world-tabs">
      {[["teams","3v3 team trials"],["duels","Player duels"],["rank","Arena ranking"]].map(([key,label])=>
        <button key={key} aria-pressed={section===key} onClick={()=>setSection(key)}>{label}</button>)}
    </div>
    {section==="teams" && <TeamArena/>}
    {section!=="teams" && !token && <p>Log in to challenge players and view the arena ranking.</p>}
    {error && <p role="alert">{error}</p>}
    {token && section==="rank" && <div className="world-panel">
      <h2>Competitive leaderboard</h2><p>Ranked duels award 25 points per win and subtract 10 per loss.</p>
      <ol className="duel-ranking">{ranks.map(p=><li key={p.id}>
        <strong>#{p.rank}</strong><ExplorerFigure player={p.character} className="figure-mini"/>
        <span>{p.username}<small>{p.wins} wins · {p.losses} losses</small></span><b>{p.points} pts</b>
        {p.id!==me && <button disabled={busy} onClick={()=>act("/duels",{opponentId:p.id}).then(()=>setSection("duels"))}>Challenge</button>}
      </li>)}</ol>
    </div>}
    {token && section==="duels" && <div className="world-panel">
      <h2>Asynchronous player duels</h2><p>Challenge a player from the ranking. Both players take turns from their accounts.</p>
      <button onClick={()=>setSection("rank")}>Find an opponent →</button>
      {!duels.length && <p>No duels yet.</p>}
      {duels.map(d=>{
        const side=d.challenger_id===me?0:1, f=d.state?.fighters;
        return <article className="duel-card" key={d.id}>
          <small>{d.status.toUpperCase()}</small><h3>{d.challenger_name} vs {d.opponent_name}</h3>
          {d.status==="pending" ? side===1 ? <>
            <button disabled={busy} onClick={()=>act("/duels/"+d.id,{action:"accept"})}>Accept</button>
            <button disabled={busy} onClick={()=>act("/duels/"+d.id,{action:"decline"})}>Decline</button>
          </> : <button disabled={busy} onClick={()=>act("/duels/"+d.id,{action:"cancel"})}>Cancel invitation</button>
          : f && <>
            <p>{f[0].name}: {f[0].hp}/{f[0].maxHp} HP · {f[1].name}: {f[1].hp}/{f[1].maxHp} HP</p>
            <p>Mana {f[side].mana} · Round {d.state.round}</p>
            {d.status==="active" && (d.state.turn===side ? <div className="world-tabs">
              {["pulse","skill","guard"].map(move=><button key={move} disabled={busy || (move==="skill" && f[side].mana<2)}
                onClick={()=>act("/duels/"+d.id,{action:"turn",move})}>{move}</button>)}
            </div> : <p>Waiting for opponent.</p>)}
            {d.status==="active" && <button disabled={busy} onClick={()=>act("/duels/"+d.id,{action:"forfeit"})}>Forfeit</button>}
            {d.status==="finished" && <p>{d.winner_id?d.winner_id===me?"Victory":"Defeat":"Draw"}</p>}
            <div className="battle-log">{d.state.log.map((line,i)=><p key={i}>{line}</p>)}</div>
          </>}
        </article>;
      })}
    </div>}
  </section>;
}
