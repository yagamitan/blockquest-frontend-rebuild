import FounderCameo from "./FounderCameo";
import { useEffect, useState } from "react";
import { Link } from "react-router";
import { useAuth } from "../auth/AuthContext";
import "./training-arena.css";
const API=import.meta.env.VITE_API;
export default function TrainingArena({mode="challenge"}) {
  const {token}=useAuth();
  const [state,setState]=useState(null);
  const [answers,setAnswers]=useState({});
  const [result,setResult]=useState(null);
  const [message,setMessage]=useState("");
  const [busy,setBusy]=useState(false);
  async function request(action="",body) {
    const response=await fetch(API+"/training/"+mode+action,{
      method:action?"POST":"GET",headers:{Authorization:"Bearer "+token,"Content-Type":"application/json"},
      ...(body?{body:JSON.stringify(body)}:{})
    });
    const data=await response.json().catch(()=>({message:"Could not reach training server."}));
    if (!response.ok) throw new Error(data.message||"Training request failed.");
    return data;
  }
  useEffect(()=>{
    let active=true;
    setState(null); setResult(null); setAnswers({}); setMessage("");
    if (token) request().then(data=>{if(active)setState(data);}).catch(e=>{if(active)setMessage(e.message);});
    return ()=>{active=false;};
  // The session is reloaded when the account or mode changes.
  },[token,mode]);
  async function start() {
    setBusy(true); setMessage("");
    try { setState(await request("/start")); setAnswers({}); setResult(null); }
    catch(e){setMessage(e.message);} finally {setBusy(false);}
  }
  async function submit() {
    setBusy(true); setMessage("");
    try {
      const data=await request("/submit",{session:state.session,answers:state.questions.map((_,i)=>answers[i])});
      setResult(data); setState(await request()); setAnswers({});
      if(data.passed) window.dispatchEvent(new Event("blockquest-player-updated"));
    } catch(e){setMessage(e.message);} finally {setBusy(false);}
  }
  const title=mode==="challenge"?"Challenge Arena":"Practice Sprint";
  return <section className="training-arena">
    <p className="feature-kicker">BLOCKQUEST · {mode==="challenge"?"HIGH STAKES KNOWLEDGE":"LOW PRESSURE TRAINING"}</p>
    <h2>{title}</h2>
    <p>{mode==="challenge"?"Five advanced scenarios. Clear every question to earn the daily reward.":"Three quick scenarios to build confidence. Clear the sprint for a smaller daily reward."}</p>
    {mode === "challenge" && <FounderCameo challenge />}
    {!token && <p><Link to="/login">Log in</Link> to enter.</p>}
    {message && <p role="alert">{message} <button onClick={()=>window.location.reload()}>Reload status</button></p>}
    {state && <><p className="training-status">{state.attempts} / {state.limit} submissions today · {state.reward} coins reward · UTC</p>
      {result && <div className="training-results" role="status">
        <strong>{result.passed?"Mission cleared! +"+result.reward+" coins":"Review your results before trying again."}</strong>
        {result.results.map((r,i)=><p key={i}>{i+1}. {r.correct?"Correct":"Incorrect"} · {r.explanation}</p>)}
      </div>}
      {state.active ? <>
        {state.questions.map((q,i)=><fieldset key={i}><legend>{i+1}. {q.prompt}</legend>
          {q.options.map((option,j)=><label key={j}><input type="radio" name={mode+i} checked={answers[i]===j}
            onChange={()=>setAnswers(old=>({...old,[i]:j}))}/> {option}</label>)}
        </fieldset>)}
        <button disabled={busy||Object.keys(answers).length!==state.questions.length} onClick={submit}>Submit mission</button>
      </> : state.rewarded ? <p>Daily reward collected. Return after 00:00 UTC.</p>
        : state.attempts>=state.limit ? <p>Daily attempts used. Return after 00:00 UTC.</p>
        : <button disabled={busy} onClick={start}>{result?"Try a new mission":"Start random mission"}</button>}
    </>}
  </section>;
}
