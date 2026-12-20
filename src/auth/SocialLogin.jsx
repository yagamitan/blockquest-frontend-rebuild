import {useEffect,useState} from "react";
import {LocalText} from "../language/LanguageContext";
const API=import.meta.env.VITE_API;
const providers=[["google","Google","G"],["facebook","Facebook","f"],["apple","Apple ID","A"],["github","GitHub","GH"],["discord","Discord","D"]];
export default function SocialLogin(){
 const [available,setAvailable]=useState(null),[failed,setFailed]=useState(false),[attempt,setAttempt]=useState(0);
 useEffect(()=>{
  const c=new AbortController();
  setFailed(false);setAvailable(null);
  fetch(API+"/auth/providers",{signal:c.signal}).then(r=>{if(!r.ok)throw Error();return r.json();})
   .then(setAvailable).catch(e=>{if(e.name!=="AbortError")setFailed(true);});
  return ()=>c.abort();
 },[attempt]);
 const enabled=providers.filter(([id])=>available?.[id]===true);
 return <div className="social-login">
  <p className="social-login__heading"><LocalText>Or continue with</LocalText></p>
  {enabled.map(([id,name,mark])=><button key={id} className="social-login__button" type="button"
    onClick={()=>window.location.assign(API+"/auth/"+id+"?returnTo="+encodeURIComponent(window.location.origin))}>
    <span className={"social-mark social-mark--"+id} aria-hidden="true">{mark}</span>{name}</button>)}
  {failed?<p role="alert"><LocalText>Could not check sign-in providers.</LocalText> <button type="button" onClick={()=>setAttempt(n=>n+1)}><LocalText>Retry</LocalText></button></p>:
   available&&!enabled.length?<p role="status"><LocalText>Third-party sign-in is not configured yet. You can still use a username and password.</LocalText></p>:
   !available?<p role="status"><LocalText>Loading sign-in options...</LocalText></p>:null}
 </div>;
}
