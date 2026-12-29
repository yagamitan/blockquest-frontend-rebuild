import {useEffect,useRef,useState} from "react";
import { useLanguage } from "../language/language-hooks";
import "./world-expeditions.css";

const citizens=[
 {name:"Sean",role:"Explorer",art:"/images/crew/portraits/sean.png",line:"I found the noticeboard! Please ignore the part where it was behind me.",choices:[
  ["Read the noticeboard","There are wild creatures on the trail and a signal at the harbor.","expeditions"],
  ["Follow the story","Mr. B is collecting stories from across the chain.","chronicle"]]},
 {name:"Captain Mira",role:"Cartographer",art:"/images/npcs/cartographer.webp",line:"My maps show the safe routes. Sean has drawn a dragon on all of them.",choices:[
  ["Explore the wilds","The Dustlane is a good place to start.","expeditions"],
  ["Plan a dungeon run","Invite allies before entering the archive dungeon.","expeditions"]]},
 {name:"Rook",role:"Field mechanic",art:"/images/npcs/fox-mechanic.webp",line:"I repair equipment. I do not repair questionable investments.",choices:[
  ["Check equipment","Your equipment changes your combat stats.","wardrobe"],
  ["Visit the tower","Every fourth floor brings a guardian.","tower"]]},
 {name:"Mr. B",role:"Arcane guide",art:"/images/mr-b.png",line:"The wilds are full of mysteries. And suspiciously confident beginners.",choices:[
  ["Tell me about the story","A signal is coming from the harbor. Your choices will shape the encounter.","expeditions"],
  ["Show me the tower","Each floor offers new choices. Every fourth floor brings a guardian.","tower"]]},
 {name:"Wendy",role:"Archive researcher",art:"/images/crew/portraits/wendy.png",line:"I mapped three routes today. Sean tried to fold the map into a boat.",choices:[
  ["Where can I explore?","The Dustlane is a good place to start. Gather allies before entering the archive dungeon.","expeditions"],
  ["Tell me about the archive","Three chambers stand between you and the Vault Keeper.","expeditions"]]},
 {name:"Archivist Vale",role:"Story keeper",art:"/images/npcs/archivist.webp",line:"A record is missing. I blame the ink. The ink blames the network.",choices:[
  ["Follow the missing record","Choose whether to investigate the signal or protect the harbor in a story quest.","expeditions"],
  ["Open the chronicle","The Chronicle contains separate main and side story encounters.","chronicle"]]},
 {name:"Nori",role:"Relic mechanic",art:"/images/crew/portraits/nori.png",line:"I can fix almost anything. Please stop asking me to fix your market predictions.",choices:[
  ["Review equipment","Check your loadout before setting out. Every slot can change your stats.","wardrobe"],
  ["Find a team","Invite another explorer by username in an expedition lobby.","expeditions"]]}
];
export function WorldCharacterDialogue({name,onClose,onSection}){
 const {t}=useLanguage(),[reply,setReply]=useState(null);
 const dialog=useRef(null);
 const current=citizens.find(c=>c.name===name);
 useEffect(()=>{if(current&&!dialog.current?.open)dialog.current?.showModal();},[current]);
 function close(){dialog.current?.close();onClose();}
 if(!current)return null;
 return <dialog ref={dialog} className="citizen-dialog" onClose={onClose}>
  <div className="dialogue-scene">
   <button className="dialogue-close" onClick={close} aria-label="Close dialogue">×</button>
   <img className="dialogue-portrait" src={current.art} alt={current.name}/>
   <div className="dialogue-box"><small>{t(current.role)}</small><h3>{current.name}</h3>
    <p>{t(reply===null?current.line:current.choices[reply][1])}</p></div>
   <div className="dialogue-choices">{reply===null?current.choices.map(([label],i)=>
    <button key={label} onClick={()=>setReply(i)}>{t(label)}</button>):<>
    <button onClick={()=>{const section=current.choices[reply][2];close();onSection(section);}}>{t("Continue to activity →")}</button>
    <button onClick={()=>setReply(null)}>{t("Ask something else")}</button></>}
    <button onClick={close}>{t("Leave conversation")}</button>
   </div>
  </div>
 </dialog>;
}
export default function WorldDialogue({onSection}){
 const {t}=useLanguage(),[name,setName]=useState(null);
 return <section className="citizen-hall">
  <header><small>CHAINBOUND · GUILD HALL</small><h2>{t("Meet the residents")}</h2><p>{t("Choose a resident to start a conversation.")}</p></header>
  <div className="citizen-list">{citizens.map(c=><button key={c.name} onClick={()=>setName(c.name)}>
   <img src={c.art} alt=""/><span><strong>{c.name}</strong><small>{t(c.role)}</small></span></button>)}</div>
  {name&&<WorldCharacterDialogue key={name} name={name} onClose={()=>setName(null)} onSection={onSection}/>}
 </section>;
}
