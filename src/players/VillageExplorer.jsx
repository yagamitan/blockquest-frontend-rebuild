import {WorldCharacterDialogue} from "./WorldDialogue";
import {useEffect,useRef,useState} from "react";
import WalkingFigure from "./WalkingFigure";
import {stops,trails,places,nearestStop,trailRoute} from "./landscape";
import { useLanguage } from "../language/language-hooks";
import "./landscape.css";

export default function VillageExplorer({profile,onVisit,onSection,onEncounter,encounterBusy}) {
  const {t}=useLanguage();
  const position=useRef([...(stops[profile?.lastPlace] || stops.harbor)]);
  const keys=useRef(new Set()), path=useRef([]), dialogRef=useRef(null), visitRef=useRef(onVisit);
  const [pos,setPos]=useState(position.current), [dialog,setDialog]=useState(null);
  const [target,setTarget]=useState(""), [zoom,setZoom]=useState(1), [facing,setFacing]=useState(1);
  const [walking,setWalking]=useState(false);
  const [encounter,setEncounter]=useState(false);
  const encounterEnabled=useRef(Boolean(onEncounter));encounterEnabled.current=Boolean(onEncounter);
  const encounterRef=useRef(false), distance=useRef(0), threshold=useRef(200+Math.random()*180);
  function dismissEncounter(){
    encounterRef.current=false;setEncounter(false);
    distance.current=0;threshold.current=240+Math.random()*220;
  }
  dialogRef.current=dialog; visitRef.current=onVisit;
  const near=Object.keys(stops).find(k=>Math.hypot(pos[0]-stops[k][0],pos[1]-stops[k][1])<28);
  function interact(k) {
    if(!k)return;
    path.current=[]; keys.current.clear(); setTarget(""); setDialog(k); visitRef.current?.(k);
  }
  function go(k) {
    const at=nearestStop(position.current);
    path.current=[stops[at],...trailRoute(at,k)];
    setDialog(null);setTarget(k);keys.current.clear();
  }
  const goRef=useRef(go); goRef.current=go;
  const interactRef=useRef(interact); interactRef.current=interact;
  useEffect(()=>{
    let frame,prev=0,paint=0;
    const down=e=>{
      if(/INPUT|SELECT|TEXTAREA|BUTTON/.test(e.target.tagName) || dialogRef.current || encounterRef.current)return;
      const k=e.key.toLowerCase();
      if(["w","a","s","d","arrowup","arrowdown","arrowleft","arrowright"].includes(k)) {
        e.preventDefault();keys.current.add(k);
      }
      if(k==="e"&&!e.repeat) {
        const p=position.current, k2=Object.keys(stops).find(s=>Math.hypot(p[0]-stops[s][0],p[1]-stops[s][1])<28);
        interactRef.current(k2);
      }
    };
    const up=e=>keys.current.delete(e.key.toLowerCase());
    const blur=()=>keys.current.clear();
    const tick=now=>{
      const dt=prev?Math.min(.04,(now-prev)/1000):0;prev=now;
      const p=position.current,k=keys.current;
      const oldX=p[0],oldY=p[1];
      if(!dialogRef.current&&!encounterRef.current) {
        const dx=+(k.has("d")||k.has("arrowright"))-+(k.has("a")||k.has("arrowleft"));
        const dy=+(k.has("s")||k.has("arrowdown"))-+(k.has("w")||k.has("arrowup"));
        if(dx||dy) {
          setWalking(true);
          if(path.current.length){path.current=[];setTarget("");}
          const len=Math.hypot(dx,dy), nx=p[0]+dx/len*120*dt, ny=p[1]+dy/len*120*dt;
          const close=trails.some(([, ,line])=>line.slice(1).some(([bx,by],i)=>{
            const [ax,ay]=line[i], vx=bx-ax,vy=by-ay;
            const f=Math.max(0,Math.min(1,((nx-ax)*vx+(ny-ay)*vy)/(vx*vx+vy*vy)));
            return Math.hypot(nx-ax-f*vx,ny-ay-f*vy)<15;
          }));
          if(close){p[0]=nx;p[1]=ny;if(dx)setFacing(Math.sign(dx));}
        } else if(path.current.length) {
          setWalking(true);
          const [x,y]=path.current[0],vx=x-p[0],vy=y-p[1],d=Math.hypot(vx,vy),step=120*dt;
          if(d<=step||d<.5){p[0]=x;p[1]=y;path.current.shift();if(!path.current.length)setTarget("");}
          else {p[0]+=vx/d*step;p[1]+=vy/d*step;if(Math.abs(vx)>1)setFacing(Math.sign(vx));}
        } else setWalking(false);
      }
      const moved=Math.hypot(p[0]-oldX,p[1]-oldY);
      if(encounterEnabled.current&&!dialogRef.current&&!encounterRef.current&&moved>0){
        distance.current+=moved;
        if(distance.current>=threshold.current){
          encounterRef.current=true;setEncounter(true);keys.current.clear();path.current=[];
          setTarget("");setWalking(false);
        }
      }
      if(now-paint>32){setPos([...p]);paint=now;}
      frame=requestAnimationFrame(tick);
    };
    window.addEventListener("keydown",down);window.addEventListener("keyup",up);window.addEventListener("blur",blur);
    frame=requestAnimationFrame(tick);
    return ()=>{cancelAnimationFrame(frame);window.removeEventListener("keydown",down);window.removeEventListener("keyup",up);window.removeEventListener("blur",blur);};
  },[]);
  const w=1200/zoom,h=675/zoom;
  const left=Math.max(0,Math.min(1200-w,pos[0]-w*.48)), top=Math.max(0,Math.min(675-h,pos[1]-h*.58));
  const map=useRef(null);
  function clickMap(e) {
    const matrix=map.current?.getScreenCTM();if(!matrix)return;
    const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(matrix.inverse());
    go(nearestStop([p.x,p.y]));
  }
  return <section className="village-shell atlas-shell">
    <div className="village-hud"><div><small>CHAINBOUND · WORLD ATLAS</small><h2>{t("Genesis Village")}</h2></div>
      <div className="village-controls"><button onClick={()=>setZoom(z=>Math.max(1,+(z-.2).toFixed(1)))} aria-label="Zoom out">−</button>
      <button onClick={()=>setZoom(z=>Math.min(1.8,+(z+.2).toFixed(1)))} aria-label="Zoom in">+</button></div></div>
    <div className="village-screen atlas-screen">
      <svg ref={map} className="village-view" viewBox={`${left} ${top} ${w} ${h}`} onPointerDown={clickMap} aria-label="Interactive illustrated world map">
        <image href="/images/world-atlas.webp" width="1200" height="675" preserveAspectRatio="none"/>
        <g className="atlas-glints" pointerEvents="none" fill="#a7fff1">
          {[[98,563],[174,613],[474,374],[532,412],[840,534],[1100,382],[420,238]].map(([x,y],i)=>
            <path key={i} d={`M${x-5} ${y} q5 -1 5 -5 q1 5 5 5 q-5 1 -5 5 q-1 -5 -5 -5`} style={{animationDelay:i*-.43+"s"}}/>)}
        </g>
        <g pointerEvents="none">{Object.entries(stops).map(([k,[x,y]])=>
          <g key={k} transform={`translate(${x} ${y-29})`}>
            <circle r="7" fill="#ffdf8b" stroke="#173746" strokeWidth="2"/>
            <text y="-12" textAnchor="middle" fill="#fff0c5" stroke="#142d3e" strokeWidth="4" paintOrder="stroke" fontSize="14" fontWeight="700">{t(places[k].name)}</text>
          </g>)}</g>
        <g transform={`translate(${pos[0]} ${pos[1]})`} pointerEvents="none">
          <ellipse rx="13" ry="5" fill="#071d2d" opacity=".65"/>
          <circle cy="-17" r="16" fill="#5af6cd" opacity=".22"/>
          <g transform={`scale(${facing} 1)`}><g ><svg x="-19" y="-51" width="38" height="53" viewBox="0 0 320 450"><WalkingFigure profile={profile} walking={walking}/></svg></g></g>
        </g>
      </svg>
    </div>
    <div className="village-bottom"><p>{t("WASD / arrows to walk · Click a destination · E to interact")}</p>
      {target && <span>{t("Walking to")} {t(places[target].name)}…</span>}
      {near && <button onClick={()=>interact(near)}>{t("Interact")} · {t(places[near].name)}</button>}</div>
    {encounter&&<aside className="map-encounter" role="status">
      <img src="/images/monsters/0.webp" alt=""/>
      <div><small>{t("Wild encounter")}</small><h3>{t("Something is moving nearby.")}</h3>
      <p>{t("A roaming creature blocks the trail. Fight or take a different route.")}</p></div>
      <div className="map-encounter-actions">
       <button disabled={encounterBusy} onClick={()=>onEncounter()}>{t("Fight")}</button>
       <button disabled={encounterBusy} onClick={dismissEncounter}>{t("Avoid encounter")}</button>
      </div>
    </aside>}
    <div className="village-destinations">{Object.entries(places).map(([k,p])=><button key={k} onClick={()=>go(k)}>{t(p.name)}</button>)}</div>
    {dialog && <WorldCharacterDialogue name={places[dialog].npc} onClose={()=>setDialog(null)} onSection={onSection}/>}
  </section>;
}
