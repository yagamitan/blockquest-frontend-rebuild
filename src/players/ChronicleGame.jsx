import { accountStorage } from "./accountStorage";
import {useEffect,useState} from "react";
import {Link} from "react-router";
import { useLanguage } from "../language/language-hooks";
import {cards,chapters,sides,fresh,start,play,endTurn,intent,shuffle} from "./chronicle-engine";
import ExplorerFigure from "./ExplorerFigure";
import "./landscape.css";

const saveKey="blockquest-chronicle-v1";
const zh={
 "Chronicle of the Chain":"链境编年史","Main story":"主线剧情","Side stories":"支线剧情",
 "The Harbor Signal":"港口信号","The Broken Record":"破碎记录","The Final Consensus":"最终共识",
 "Nori’s Missing Toolkit":"Nori遗失的工具箱","Sean’s Delivery":"Sean的快递",
 "Genesis Harbor":"创世港","Forked Archive":"分叉档案馆","Validator Citadel":"验证者城堡","Relic Forge":"遗物工坊","Explorer Square":"探险广场",
 "Signal Sentinel":"信号守卫","Fork Wraith":"分叉幽灵","Consensus Engine":"共识引擎","Scrap Familiar":"废料灵兽","Parcel Mimic":"拟态包裹",
 "Flux Blade":"流光之刃","Consensus Ward":"共识护盾","Crystal Burst":"水晶爆裂","Recovery Bloom":"复苏之花","Time Slip":"时间跃迁","Meteor Protocol":"陨星协议",
 "Deal 6 damage.":"造成6点伤害。","Gain 6 block this turn.":"本回合获得6点格挡。","Deal 13 damage.":"造成13点伤害。","Restore 5 health.":"恢复5点生命。","Draw 2 cards.":"抽2张牌。","Deal 22 damage.":"造成22点伤害。",
 "Enter encounter":"进入战斗","Locked":"未解锁","Completed":"已完成","End turn":"结束回合","Return to story":"返回剧情","Choose a reward":"选择奖励","Restart adventure":"重新开始冒险","Back to world":"返回世界",
 "A signal appears in an abandoned ledger. Mr. B wants to investigate before Sean presses every glowing button.":"废弃账本出现了信号。B先生想在Sean按遍所有发光按钮前调查清楚。",
 "Two conflicting records have reached the archive. Wendy needs a defender while she traces the fork.":"两份冲突记录送到了档案馆。Wendy追查分叉时需要有人保护。",
 "The citadel has stopped validating blocks. Restore consensus and discover who sent the signal.":"城堡停止验证区块。恢复共识，找出信号的来源。",
 "Nori’s toolkit vanished near the forge. Recover it to earn a new spell.":"Nori的工具箱在工坊附近失踪了。找回它可以获得新法术。",
 "Sean promised to deliver a parcel. Naturally, he forgot the parcel at the harbor.":"Sean答应送快递。当然，他把快递忘在港口了。"
};
function load(){
 try {const s=JSON.parse(accountStorage.getItem(saveKey));return s && Array.isArray(s.deck) && typeof s.chapter==="number"?s:fresh();}
 catch{return fresh();}
}
export default function ChronicleGame({profile}){
 const {t,language}=useLanguage();
 const tr=s=>language.startsWith("zh")?(zh[s]||t(s)):t(s);
 const [state,setState]=useState(load), [rewards,setRewards]=useState([]);
 const b=state.battle, mission=b?(b.type==="main"?chapters:sides)[b.index]:null;
 useEffect(()=>{accountStorage.setItem(saveKey,JSON.stringify(state));},[state]);
 function reward(){
   const pool=shuffle(Object.keys(cards)).slice(0,3);setRewards(pool);
 }
 function playCard(i){
   const next=play(state,i);setState(next);
   if(next.battle.result==="won")reward();
 }
 function choose(key){
   setState(s=>({...s,deck:[...s.deck,key],health:Math.min(45,s.health+8),battle:null}));setRewards([]);
 }
 function leave(){
   setState(s=>({...s,health:45,battle:null}));setRewards([]);
 }
 return <section className="chronicle">
   <div className="chronicle-head"><div><small>BLOCKQUEST · DECK ADVENTURE</small><h2>{tr("Chronicle of the Chain")}</h2></div>
     <Link to="/world">{tr("Back to world")}</Link></div>
   {!b ? <>
     <div className="chronicle-intro"><strong>HP {state.health} / 45</strong><span>✦ {state.coins} · {state.deck.length} cards</span></div>
     {[["Main story",chapters,"main"],["Side stories",sides,"side"]].map(([title,list,type])=>
       <section key={type}><h3>{tr(title)}</h3><div className="chronicle-missions">{list.map((m,i)=>{
         const done=type==="main"?i<state.chapter:state.sideDone.includes(i);
         const locked=type==="main"&&i>state.chapter;
         return <article key={m.name} style={{"--mission-art":`url(/images/tower/creature-${m.art}.webp)`}}>
           <small>{tr(m.place)}</small><h4>{tr(m.name)}</h4><p>{tr(m.story)}</p>
           <button disabled={done||locked} onClick={()=>setState(s=>start(s,type,i))}>{tr(done?"Completed":locked?"Locked":"Enter encounter")}</button>
         </article>;
       })}</div></section>)}
     <button className="chronicle-reset" onClick={()=>{if(window.confirm(tr("Restart adventure")+"?"))setState(fresh());}}>{tr("Restart adventure")}</button>
   </> : <>
     <div className="chronicle-arena">
       <div className="chronicle-fighter"><ExplorerFigure player={profile}/></div>
       <div className="chronicle-player-stat"><strong>Explorer</strong><span>HP {state.health} / 45</span><span>⚡ {b.energy} / 3</span><span>◇ {b.block} block</span></div>
       <img className="chronicle-enemy" src={`/images/tower/creature-${mission.art}.webp`} alt={tr(mission.enemy)}/>
       <div className="chronicle-enemy-stat"><strong>{tr(mission.enemy)}</strong><span>HP {Math.max(0,b.hp)} / {b.max}</span>
         <progress value={Math.max(0,b.hp)} max={b.max}/>{!b.result&&<span>⚔ {intent(b)} incoming</span>}</div>
     </div>
     {b.result==="won" ? <div className="chronicle-reward"><h3>{tr("Choose a reward")}</h3>
       {(rewards.length?rewards:Object.keys(cards).slice(0,3)).map(k=><button key={k} onClick={()=>choose(k)}>{tr(cards[k].name)}</button>)}</div>
      : b.result==="lost" ? <div className="chronicle-reward"><h3>Encounter failed</h3><button onClick={leave}>{tr("Return to story")}</button></div>
      : <><div className="chronicle-turn"><strong>TURN {b.turn}</strong><span>{b.log}</span><span>Deck {b.draw.length} · Discard {b.discard.length}</span>
        <button onClick={()=>setState(s=>endTurn(s))}>{tr("End turn")}</button></div>
        <div className="chronicle-hand">{b.hand.map((k,i)=><button className={"chronicle-card "+cards[k].kind} key={i+"-"+k}
          disabled={b.energy<cards[k].cost} onClick={()=>playCard(i)}>
          <img src={`/images/chronicle/card-${cards[k].art}.webp`} alt=""/>
          <span className="card-cost">{cards[k].cost}</span><strong>{tr(cards[k].name)}</strong><small>{tr(cards[k].text)}</small>
        </button>)}</div>
        <button className="chronicle-reset" onClick={()=>{if(window.confirm("Leave this encounter?"))leave();}}>Leave encounter</button></>}
   </>}
 </section>;
}
