import {useEffect,useRef,useState} from "react";
import { useLanguage } from "../language/language-hooks";
import "./world-expeditions.css";

import { worldResidents as citizens } from "./world-residents";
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
