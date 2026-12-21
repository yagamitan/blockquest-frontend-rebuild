import { accountStorage } from "./accountStorage";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import GameViewport from "./GameViewport";
import { createVault, nextVault, updateVault } from "./vault-engine";
import { createVaultRenderer } from "./vault-render";
import "./game-viewport.css";

function best(){try{return Number(accountStorage.getItem("bq-best-vault"))||0;}catch{return 0;}}
function mapDraw(canvas,g) {
  if(!canvas)return;
  const c=canvas.getContext("2d"), s=8;
  c.clearRect(0,0,136,120);
  for(let z=0;z<15;z++)for(let x=0;x<17;x++){
    c.fillStyle=g.map[z][x]?"#203745":"#668c87";c.fillRect(x*s,z*s,s-1,s-1);
  }
  for(const e of g.foes)if(e.hp){c.fillStyle="#ff7796";c.fillRect(e.x*s-2,e.z*s-2,4,4);}
  if(!g.key.taken){c.fillStyle="#ffcf6b";c.fillRect(g.key.x*s-2,g.key.z*s-2,4,4);}
  c.fillStyle="#64ffdd";c.fillRect(g.exit[0]*s,g.exit[1]*s,s,s);
  c.save();c.translate(g.p.x*s,g.p.z*s);c.rotate(g.p.angle);
  c.fillStyle="#fff3b4";c.beginPath();c.moveTo(0,-5);c.lineTo(4,4);c.lineTo(-4,4);c.fill();c.restore();
}
export default function VaultExpedition(){
  const canvas=useRef(null), map=useRef(null), game=useRef(null), keys=useRef({}), hit=useRef(false);
  const modeRef=useRef("idle"), drag=useRef(null), locked=useRef(false);
  const [mode,setMode]=useState("idle"),[hud,setHud]=useState({stage:1,hp:5,score:0,key:false,foes:4});
  const [high,setHigh]=useState(best),[error,setError]=useState("");
  function change(m){modeRef.current=m;setMode(m);keys.current={};hit.current=false;drag.current=null;
    if(m!=="playing"&&document.pointerLockElement===canvas.current)document.exitPointerLock();}
  function snapshot(g){return {stage:g.stage+1,hp:g.p.hp,score:g.score,key:g.key.taken,firing:g.p.attack>0,foes:g.foes.filter(e=>e.hp>0).length};}
  function start(){game.current=createVault();setHud(snapshot(game.current));change("playing");canvas.current?.focus();}
  function next(){game.current=nextVault(game.current);setHud(snapshot(game.current));change("playing");canvas.current?.focus();}
  function pause(){if(modeRef.current==="playing")change("paused");else if(modeRef.current==="paused"){change("playing");canvas.current?.focus();}}
  useEffect(()=>{
    const canvasNode=canvas.current;
    let renderer,frame,previous=0,lastHud=0;
    const preview=createVault(); game.current=preview;
    try{renderer=createVaultRenderer(canvas.current);}catch(e){setError(e.message);return;}
    function draw(now) {
      const dt=previous?Math.min((now-previous)/1000,.035):0;previous=now;
      const g=game.current;
      if(modeRef.current==="playing"){
        updateVault(g,dt,keys.current,hit.current||keys.current[" "]);
        hit.current=false;
        if(g.status!=="playing"){
          change(g.status);setHud(snapshot(g));
          if(g.status==="won"||g.status==="lost"){
            const h=Math.max(best(),g.score);try{accountStorage.setItem("bq-best-vault",String(h));}catch{/* storage unavailable */}setHigh(h);
          }
        }else if(now-lastHud>120){setHud(snapshot(g));lastHud=now;}
      }
      renderer.draw(g);mapDraw(map.current,g);frame=requestAnimationFrame(draw);
    }
    function down(e){
      const k=e.key.length===1?e.key.toLowerCase():e.key;
      if((k==="Escape"||k==="p")&&!e.repeat&&["playing","paused"].includes(modeRef.current)){
        e.preventDefault();change(modeRef.current==="playing"?"paused":"playing");return;
      }
      if(modeRef.current!=="playing"||!["w","a","s","d","q","e"," ","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(k))return;
      e.preventDefault();keys.current[k]=true;if(k===" ")hit.current=true;
    }
    function up(e){keys.current[e.key.length===1?e.key.toLowerCase():e.key]=false;}
    function blur(){if(modeRef.current==="playing")change("paused");}
    function mouse(e){if(document.pointerLockElement===canvas.current&&modeRef.current==="playing")
      game.current.p.angle+=e.movementX*.0035;}
    function lockChange(){
      if(document.pointerLockElement===canvas.current){locked.current=true;return;}
      const wasLocked=locked.current;locked.current=false;
      if(wasLocked&&modeRef.current==="playing")change("paused");
    }
    document.addEventListener("mousemove",mouse);document.addEventListener("pointerlockchange",lockChange);
    window.addEventListener("keydown",down);window.addEventListener("keyup",up);window.addEventListener("blur",blur);
    frame=requestAnimationFrame(draw);
    return ()=>{cancelAnimationFrame(frame);renderer.dispose();
      if(document.pointerLockElement===canvasNode)document.exitPointerLock();
      document.removeEventListener("mousemove",mouse);document.removeEventListener("pointerlockchange",lockChange);
      window.removeEventListener("keydown",down);
      window.removeEventListener("keyup",up);window.removeEventListener("blur",blur);};
  },[]);
  function pointerDown(e){if(modeRef.current!=="playing")return;
    if(document.pointerLockElement===canvas.current){hit.current=true;return;}
    e.currentTarget.setPointerCapture(e.pointerId);drag.current=e.clientX;hit.current=true;}
  function pointerMove(e){if(typeof drag.current!=="number"||modeRef.current!=="playing")return;
    game.current.p.angle+=(e.clientX-drag.current)*.008;drag.current=e.clientX;}
  function pointerUp(){drag.current=null;}
  async function mouseLook(){
    try {await canvas.current.requestPointerLock();}
    catch { /* Drag and keyboard controls remain available. */ }
  }
  return <GameViewport><section className="bq-game">
    <Link className="void-back" to="/arcade">← Arcade Hall</Link>
    <header><div className="bq-game-kicker">BLOCKQUEST · 3D DUNGEON</div><h1>Vault Expedition</h1>
      <p>Explore three procedurally built vaults, recover the key and clear the sentinels.</p></header>
    <div className="bq-game-machine">
      <div className="bq-game-hud"><span>VAULT<b>{hud.stage}/3</b></span><span>HEALTH<b>{hud.hp}</b></span>
        <span>SENTINELS<b>{hud.foes}</b></span><span>KEY<b>{hud.key?"Found":"Missing"}</b></span>
        <span>SCORE<b>{hud.score}</b></span><span>BEST<b>{high}</b></span></div>
      <div className="bq-game-screen vault-screen">
        <canvas ref={canvas} width="960" height="540" tabIndex={0} aria-label="3D vault game"
          onPointerDown={pointerDown} onPointerMove={pointerMove} onPointerUp={pointerUp} onPointerCancel={pointerUp}/>
        {mode==="playing" && <div className={"vault-reticle"+(hud.firing?" vault-reticle--fire":"")} aria-hidden="true">✛</div>}
        <canvas ref={map} className="vault-map" width="136" height="120" aria-label="Vault map"/>
        {(mode!=="playing"||error) && <div className="bq-game-overlay">
          <span className="bq-game-kicker">VAULT EXPEDITION</span>
          <strong>{error?"3D unavailable":({idle:"Enter the vault",paused:"Paused",clear:"Vault cleared",won:"Expedition complete",lost:"Expedition ended"})[mode]}</strong>
          {error?<span>{error}</span>:mode==="clear"?<button onClick={next}>Next vault →</button>:
            <button onClick={mode==="paused"?pause:start}>{mode==="paused"?"Resume":mode==="idle"?"Start game":"Play again"}</button>}
        </div>}
      </div>
      <div className="bq-game-controls"><button onClick={pause} disabled={!["playing","paused"].includes(mode)}>{mode==="paused"?"Resume":"Pause"}</button>
        <button onClick={mouseLook} disabled={mode!=="playing"}>Mouse look</button>
        <button onClick={start} disabled={!!error}>Restart</button></div>
    </div>
    <div className="bq-game-guide"><h2>Field briefing</h2><p>Move with WASD. Turn with Q/E or left/right arrows. Click Mouse look for free aiming, then click to release an energy pulse. Escape releases the mouse. You can also drag to aim or press Space to fire. Find the gold key, clear all sentinels and reach the teal exit. P pauses.</p>
      <small>WebGL 3D · Personal best saved on this device.</small></div>
  </section></GameViewport>;
}
