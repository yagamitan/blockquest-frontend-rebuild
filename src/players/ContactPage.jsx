import { LocalText } from "../language/LanguageContext";
import { useEffect, useState } from "react";
import { Link } from "react-router";
import "./contact.css";
const API=import.meta.env.VITE_API;
export default function ContactPage(){
 const [form,setForm]=useState({name:"",email:"",description:""});
 const [review,setReview]=useState(false);
 const [available,setAvailable]=useState(null);
 const [message,setMessage]=useState("");
 const [busy,setBusy]=useState(false);
 useEffect(()=>{
   const c=new AbortController();
   fetch(API+"/contact/status",{signal:c.signal}).then(r=>r.json()).then(d=>setAvailable(d.configured))
     .catch(e=>{if(e.name!=="AbortError")setAvailable(false);});
   return ()=>c.abort();
 },[]);
 function update(field,value){setForm(old=>({...old,[field]:value}));}
 async function send(){
   setBusy(true);setMessage("");
   try{
     const r=await fetch(API+"/contact",{method:"POST",headers:{"Content-Type":"application/json"},
       body:JSON.stringify({...form,confirmed:true})});
     if(!r.ok)throw new Error(await r.text());
     setForm({name:"",email:"",description:""});setReview(false);setMessage("Your message was sent.");
   }catch(e){setMessage(e.message);}finally{setBusy(false);}
 }
 return <section className="feature-page contact-page">
   <p className="feature-kicker"><LocalText>BLOCKQUEST · SUPPORT</LocalText></p><h1><LocalText>Contact Us</LocalText></h1>
   <p><LocalText>Share feedback, report a problem or ask a question. Never include passwords or recovery phrases.</LocalText></p>
   {available===false&&<p role="status"><LocalText>Email delivery is currently unavailable.</LocalText></p>}
   {message&&<p role="status">{message}</p>}
   {!review?<form onSubmit={e=>{e.preventDefault();setMessage("");setReview(true);}}>
     <label>Name<input required maxLength={80} value={form.name} onChange={e=>update("name",e.target.value)}/></label>
     <label>Email<input required type="email" maxLength={254} value={form.email} onChange={e=>update("email",e.target.value)}/></label>
     <label>Description<textarea required maxLength={3000} rows={7} value={form.description} onChange={e=>update("description",e.target.value)}/></label>
     <button disabled={available!==true}><LocalText>Review message</LocalText></button>
   </form>:<div className="contact-review">
     <h2><LocalText>Confirm your message</LocalText></h2><p><strong>{form.name}</strong> · {form.email}</p>
     <p className="contact-description">{form.description}</p>
     <button disabled={busy} onClick={send}>{busy?"Sending…":"Confirm and send"}</button>
     <button disabled={busy} onClick={()=>setReview(false)}>Edit message</button>
   </div>}
   <Link to="/"><LocalText>← Back to Main Quest</LocalText></Link>
 </section>;
}
