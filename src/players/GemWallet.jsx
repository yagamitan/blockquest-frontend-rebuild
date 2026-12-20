import {useEffect,useState} from "react";
import {LocalText} from "../language/LanguageContext";
export default function GemWallet({token,balance}) {
 const [enabled,setEnabled]=useState(false),[message,setMessage]=useState(""),[busy,setBusy]=useState(false);
 useEffect(()=>{const c=new AbortController();fetch(import.meta.env.VITE_API+"/gems/status",{signal:c.signal})
   .then(r=>r.json()).then(v=>setEnabled(v.enabled)).catch(()=>{});return ()=>c.abort();},[]);
 async function checkout(){
  setBusy(true);setMessage("");
  try{const r=await fetch(import.meta.env.VITE_API+"/gems/checkout",{method:"POST",headers:{Authorization:"Bearer "+token}});
   if(!r.ok)throw Error(await r.text());const {url}=await r.json();window.location.assign(url);
  }catch(e){setMessage(e.message);setBusy(false);}
 }
 return <div className="gem-wallet"><div><strong>◆ {balance??0} <LocalText>Gems</LocalText></strong>
  <p><LocalText>Premium equipment currency. Earn gems every five levels or recharge when available.</LocalText></p></div>
  <button disabled={!enabled||busy} onClick={checkout}><LocalText>Recharge 100 gems</LocalText></button>
  {!enabled&&<small><LocalText>Recharge is currently unavailable.</LocalText></small>}
  {message&&<p role="status">{message}</p>}</div>;
}
