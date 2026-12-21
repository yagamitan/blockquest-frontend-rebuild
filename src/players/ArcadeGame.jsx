import { accountStorage } from "./accountStorage";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import GameViewport from "./GameViewport";
import "./game-viewport.css";

const WIDTH=960, HEIGHT=540;
const controls=new Set(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","a","d","w","s","j","z","k"," ","Shift"]);
function normalize(key) { return key.length===1 ? key.toLowerCase():key; }
function readBest(id) { try { return Number(accountStorage.getItem("bq-best-"+id))||0; } catch { return 0; } }
export default function ArcadeGame({ config }) {
  const canvas=useRef(null), game=useRef(null), input=useRef({keys:{},pressed:{},aim:null});
  const [hud,setHud]=useState(null), [mode,setMode]=useState("idle"), [best,setBest]=useState(()=>readBest(config.id));
  const modeRef=useRef("idle");
  function changeMode(next) { modeRef.current=next; setMode(next); input.current={keys:{},pressed:{},aim:null}; }
  function start() {
    game.current=config.create(); setHud(config.hud(game.current)); changeMode("playing");
    canvas.current?.focus();
  }
  function pause() {
    if(modeRef.current==="playing") changeMode("paused");
    else if(modeRef.current==="paused") { changeMode("playing"); canvas.current?.focus(); }
  }
  function choose(choice) {
    if(modeRef.current!=="upgrade" && modeRef.current!=="clear") return;
    config.choose(game.current,choice); setHud(config.hud(game.current)); changeMode(game.current.status);
    canvas.current?.focus();
  }
  useEffect(()=>{
    const ctx=canvas.current.getContext("2d"), art={};
    const preview=config.create();
    const images=Object.entries(config.art||{}).map(([key,url])=>{
      const img=new Image(); art[key]=img; img.src=url; return img;
    });
    let frame, previous=0, lastHud=0;
    function draw(now) {
      const dt=previous?Math.min((now-previous)/1000,.035):0; previous=now;
      const g=game.current;
      if(g && modeRef.current==="playing") {
        config.update(g,dt,input.current);
        input.current.pressed={};
        if(g.status!=="playing") {
          changeMode(g.status); setHud(config.hud(g));
          if(g.status==="won" || g.status==="lost") {
            const high=Math.max(readBest(config.id),g.score);
            try { accountStorage.setItem("bq-best-"+config.id,String(high)); } catch { /* storage unavailable */ }
            setBest(high);
          }
        } else if(now-lastHud>110) { setHud(config.hud(g)); lastHud=now; }
      }
      config.render(ctx,g||preview,art,now/1000);
      frame=requestAnimationFrame(draw);
    }
    function down(e) {
      const key=normalize(e.key);
      if(key==="Escape" || key==="p") {
        if(!e.repeat && ["playing","paused"].includes(modeRef.current)) {
          e.preventDefault();
          changeMode(modeRef.current==="playing"?"paused":"playing");
        }
        return;
      }
      if(modeRef.current!=="playing" || !controls.has(key)) return;
      e.preventDefault();
      input.current.keys[key]=true;
      if(!e.repeat) input.current.pressed[key]=true;
    }
    function up(e) { input.current.keys[normalize(e.key)]=false; }
    function blur() { if(modeRef.current==="playing") changeMode("paused"); }
    window.addEventListener("keydown",down);window.addEventListener("keyup",up);window.addEventListener("blur",blur);
    frame=requestAnimationFrame(draw);
    return ()=>{cancelAnimationFrame(frame);window.removeEventListener("keydown",down);
      window.removeEventListener("keyup",up);window.removeEventListener("blur",blur);images.forEach(i=>{i.onload=null;});};
  },[config]);
  function aim(e) {
    if(modeRef.current!=="playing") return;
    const rect=canvas.current.getBoundingClientRect();
    input.current.aim={x:(e.clientX-rect.left)*WIDTH/rect.width,y:(e.clientY-rect.top)*HEIGHT/rect.height};
  }
  function touchKey(e,key,down) {
    e.preventDefault();
    if(down) { e.currentTarget.setPointerCapture(e.pointerId); input.current.keys[key]=true; input.current.pressed[key]=true; }
    else input.current.keys[key]=false;
  }
  return <GameViewport><section className="bq-game">
    <Link className="void-back" to="/arcade">← Arcade Hall</Link>
    <header><div className="bq-game-kicker">BLOCKQUEST · {config.genre}</div><h1>{config.title}</h1><p>{config.description}</p></header>
    <div className="bq-game-machine">
      <div className="bq-game-hud" aria-live="off">
        {(hud?Object.entries(hud):[["MODE","Ready"]]).map(([name,value])=><span key={name}>{name}<b>{value}</b></span>)}
        <span>BEST<b>{best.toLocaleString()}</b></span>
      </div>
      <div className="bq-game-screen">
        <canvas ref={canvas} width={WIDTH} height={HEIGHT} tabIndex={0} aria-label={config.title+" game area"}
          onPointerMove={aim} onPointerDown={aim} />
        {mode!=="playing" && <div className="bq-game-overlay">
          <span className="bq-game-kicker">{mode==="idle"?"ARCADE CABINET":mode==="paused"?"FLIGHT HOLD":"MISSION REPORT"}</span>
          <strong>{({idle:config.title,paused:"Paused",clear:"Stage cleared",upgrade:"Choose an upgrade",won:"Victory!",lost:"Run complete"})[mode]}</strong>
          {mode==="idle" && <span>{config.tagline}</span>}
          {mode==="upgrade" ? <div className="bq-game-controls">{config.options.map(([key,label])=>
            <button key={key} onClick={()=>choose(key)}>{label}</button>)}</div> :
           mode==="clear" ? <button onClick={()=>choose("next")}>Next stage →</button> :
           <button onClick={mode==="paused"?pause:start}>{mode==="idle"?"Start game":mode==="paused"?"Resume":"Play again"}</button>}
        </div>}
      </div>
      <div className="bq-game-controls">
        <button disabled={!["playing","paused"].includes(mode)} onClick={pause}>{mode==="paused"?"Resume":"Pause"}</button>
        <button onClick={start}>Restart</button>
      </div>
      {mode==="playing" && <div className="bq-game-touch" aria-label="Touch controls">
        {config.touch.map(([key,label])=><button key={key} onPointerDown={e=>touchKey(e,key,true)}
          onPointerUp={e=>touchKey(e,key,false)} onPointerCancel={e=>touchKey(e,key,false)}>{label}</button>)}
      </div>}
    </div>
    <div className="bq-game-guide"><h2>Field briefing</h2><p>{config.instructions}</p>
      <small>Practice arcade · Best score is saved on this device.</small></div>
  </section></GameViewport>;
}
