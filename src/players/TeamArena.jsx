import { LocalText } from "../language/LanguageContext";
import { drawFighter } from "./arena-fighter";
import { useEffect, useRef, useState } from "react";

const W=960,H=560;
const arenas={
  prism:{name:"Prism Crossing",walls:[[240,100,105,35],[240,425,105,35],[615,100,105,35],[615,425,105,35],[385,180,45,85],[530,295,45,85]],
    colors:["#193d4d","#275b64","#3e7371"]},
  vault:{name:"Vault Gardens",walls:[[190,195,90,55],[190,310,90,55],[680,195,90,55],[680,310,90,55],[410,80,140,32],[410,448,140,32]],
    colors:["#292944","#434367","#595682"]},
};
const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
function blocked(x,y,r,walls) {
  return x<r || y<r || x>W-r || y>H-r || walls.some(([a,b,w,h])=>x+r>a && x-r<a+w && y+r>b && y-r<b+h);
}
function makeGame(map,mode) {
  const units=[];
  for(let team=0;team<2;team++) for(let i=0;i<3;i++) units.push({
    team,i,x:team?850:110,y:180+i*100,hp:100,cool:0,respawn:0,gems:0,angle:team?Math.PI:0,
  });
  return {map,mode,units,shots:[],sparks:[],keys:new Set(),pointer:null,firing:false,
    gems:[],gemClock:0,hold:0,holder:-1,scores:[0,0],time:0,status:"playing"};
}
function spark(g,x,y,color) {
  for(let i=0;i<9;i++) {const a=i*.698+Math.random()*.3,s=30+Math.random()*75;
    g.sparks.push({x,y,dx:Math.cos(a)*s,dy:Math.sin(a)*s,life:.45,color});}
}
function move(u,dx,dy,dt,walls) {
  const l=Math.hypot(dx,dy); if(!l) return;
  const v=105*dt, nx=u.x+dx/l*v,ny=u.y+dy/l*v;
  if(!blocked(nx,ny,15,walls)) {u.x=nx;u.y=ny;return;}
  const angle=Math.atan2(dy,dx);
  for(const offset of [.8,-.8,1.57,-1.57,2.3,-2.3]) {
    const x=u.x+Math.cos(angle+offset)*v,y=u.y+Math.sin(angle+offset)*v;
    if(!blocked(x,y,15,walls)) {u.x=x;u.y=y;return;}
  }
}
function cast(g,u,x,y) {
  if(u.cool>0) return;
  const a=Math.atan2(y-u.y,x-u.x);
  u.angle=a; u.cool=.62;
  g.shots.push({x:u.x+Math.cos(a)*19,y:u.y+Math.sin(a)*19,dx:Math.cos(a)*360,dy:Math.sin(a)*360,team:u.team,life:1.25});
}
function update(g,dt) {
  const walls=arenas[g.map].walls;
  g.time+=dt;
  for(const u of g.units) {
    if(u.respawn>0) {
      u.respawn-=dt;
      if(u.respawn<=0) {u.hp=100;u.x=u.team?850:110;u.y=180+u.i*100;}
      continue;
    }
    const oldX=u.x, oldY=u.y;
    u.cool=Math.max(0,u.cool-dt);
    if(u.team===0 && u.i===0) {
      const k=g.keys;
      move(u,(k.has("d")||k.has("arrowright")?1:0)-(k.has("a")||k.has("arrowleft")?1:0),
        (k.has("s")||k.has("arrowdown")?1:0)-(k.has("w")||k.has("arrowup")?1:0),dt,walls);
      if(g.pointer) u.angle=Math.atan2(g.pointer.y-u.y,g.pointer.x-u.x);
      if(g.firing && g.pointer) cast(g,u,g.pointer.x,g.pointer.y);
      if(k.has(" ")) {
        const foe=g.units.filter(v=>v.team!==u.team && !v.respawn).sort((a,b)=>distance(a,u)-distance(b,u))[0];
        if(foe) cast(g,u,foe.x,foe.y);
      }
    } else {
      const foe=g.units.filter(v=>v.team!==u.team && !v.respawn).sort((a,b)=>distance(a,u)-distance(b,u))[0];
      let tx=480+(u.i-1)*30,ty=280+(u.i-1)*28;
      if(g.mode==="gems" && g.gems.length) {
        const gem=[...g.gems].sort((a,b)=>distance(a,u)-distance(b,u))[0];tx=gem.x;ty=gem.y;
      } else if(g.mode==="zone") {tx=480+(u.i-1)*20;ty=280+(u.i-1)*20;}
      if(foe && distance(foe,u)<175) {
        if(distance(foe,u)>105) {tx=foe.x;ty=foe.y;}
        else {tx=u.x+Math.sin(g.time*2+u.i)*25;ty=u.y+Math.cos(g.time*2+u.i)*25;}
        cast(g,u,foe.x,foe.y);
      }
      if(blocked(tx,ty,15,walls)) ty+=55;
      move(u,tx-u.x,ty-u.y,dt*.77,walls);
    }
    const moving=Math.hypot(u.x-oldX,u.y-oldY)>0.01;
    u.motion=(u.motion||0)+((moving?1:0)-(u.motion||0))*Math.min(1,dt*12);
    if(g.mode==="gems") {
      g.gems=g.gems.filter(gem=>{
        if(distance(u,gem)<24) {u.gems++;spark(g,gem.x,gem.y,"#71ffe0");return false;}
        return true;
      });
    }
  }
  for(const s of g.shots) {
    s.x+=s.dx*dt;s.y+=s.dy*dt;s.life-=dt;
    if(blocked(s.x,s.y,3,walls)) {s.life=0;continue;}
    const foe=g.units.find(u=>u.team!==s.team && !u.respawn && distance(u,s)<19);
    if(foe) {
      foe.hp-=20;s.life=0;spark(g,s.x,s.y,s.team?"#ff9b88":"#6effdd");
      if(foe.hp<=0) {
        foe.hp=0;foe.respawn=4;
        for(let n=0;n<foe.gems;n++) g.gems.push({x:foe.x+Math.cos(n*2)*13,y:foe.y+Math.sin(n*2)*13});
        foe.gems=0;
      }
    }
  }
  g.shots=g.shots.filter(s=>s.life>0);
  for(const p of g.sparks) {p.x+=p.dx*dt;p.y+=p.dy*dt;p.life-=dt;}
  g.sparks=g.sparks.filter(p=>p.life>0);
  if(g.mode==="gems") {
    g.gemClock+=dt;
    if(g.gemClock>2.2 && g.gems.length<12) {g.gemClock=0;g.gems.push({x:480,y:280});}
    g.scores=[0,1].map(t=>g.units.filter(u=>u.team===t).reduce((n,u)=>n+u.gems,0));
    const leader=g.scores[0]>=10 && g.scores[0]>g.scores[1]?0:g.scores[1]>=10 && g.scores[1]>g.scores[0]?1:-1;
    if(leader!==g.holder) {g.holder=leader;g.hold=0;}
    if(leader>=0) {g.hold+=dt;if(g.hold>=8) g.status=leader===0?"won":"lost";}
  } else {
    const count=[0,1].map(t=>g.units.filter(u=>u.team===t && !u.respawn && Math.hypot(u.x-480,u.y-280)<85).length);
    if(Boolean(count[0])!==Boolean(count[1])) {
      const team=count[0]?0:1;g.scores[team]=Math.min(100,g.scores[team]+dt*7);
      if(g.scores[team]>=100) g.status=team===0?"won":"lost";
    }
  }
  if(g.time>150 && g.status==="playing") g.status=g.scores[0]===g.scores[1]?"draw":g.scores[0]>g.scores[1]?"won":"lost";
}
function diamond(ctx,x,y,r,color) {
  ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(x,y-r);ctx.lineTo(x+r*.7,y);ctx.lineTo(x,y+r);ctx.lineTo(x-r*.7,y);ctx.closePath();ctx.fill();
}
function draw(ctx,g,art) {
  const a=arenas[g.map], t=g.time;
  ctx.clearRect(0,0,W,H);
  const bg=ctx.createLinearGradient(0,0,W,H);bg.addColorStop(0,a.colors[0]);bg.addColorStop(.55,a.colors[1]);bg.addColorStop(1,a.colors[0]);
  ctx.fillStyle=bg;ctx.fillRect(0,0,W,H);
  if(art?.complete && art.naturalWidth) {
    ctx.drawImage(art,0,0,W,H);
    ctx.fillStyle=g.map==="vault"?"#34245555":"#07273333";ctx.fillRect(0,0,W,H);
  }
  ctx.strokeStyle=art?.complete?"#b9ebce08":"#b9ebce17";ctx.lineWidth=1;
  for(let x=0;x<W;x+=32) for(let y=0;y<H;y+=32) {
    ctx.strokeRect(x+(y%64?16:0),y,32,32);
    if((x*7+y*3)%11<3) {ctx.fillStyle="#a4d5ad25";ctx.fillRect(x+7,y+8,4,2);}
  }
  ctx.strokeStyle="#d5b46b66";ctx.lineWidth=3;
  ctx.beginPath();ctx.arc(480,280,87,0,Math.PI*2);ctx.stroke();
  ctx.fillStyle=g.mode==="zone"?"#4bdbc329":"#a783e51c";ctx.fill();
  ctx.setLineDash([7,8]);ctx.strokeStyle="#ffe4a766";ctx.beginPath();ctx.arc(480,280,76,0,Math.PI*2);ctx.stroke();ctx.setLineDash([]);
  for(const [x,y,w,h] of a.walls) {
    ctx.fillStyle="#081b2b88";ctx.fillRect(x+8,y+14,w,h);
    ctx.fillStyle="#344658";ctx.fillRect(x,y-3,w,h+9);
    ctx.fillStyle=a.colors[2];ctx.fillRect(x,y-13,w,h);
    ctx.strokeStyle="#a2b8a8";ctx.lineWidth=2;ctx.strokeRect(x,y-13,w,h);
    ctx.strokeStyle="#c4d7b533";ctx.beginPath();ctx.moveTo(x+5,y-7);ctx.lineTo(x+w-5,y-7);ctx.stroke();
    diamond(ctx,x+w/2,y+h/2-10,7,"#e7c27d");
  }
  for(const gem of g.gems) {
    ctx.save();ctx.shadowBlur=16;ctx.shadowColor="#63ffe0";
    diamond(ctx,gem.x,gem.y+Math.sin(t*4)*3,11,"#5cf2d3");ctx.restore();
  }
  for(const u of [...g.units].sort((a,b)=>a.y-b.y)) {
    if(u.respawn>0) continue;
    const color=u.team?"#ef756c":"#54e2c4";
    drawFighter(ctx,u,t);
    ctx.fillStyle="#142331";ctx.fillRect(u.x-20,u.y-29,40,5);
    ctx.fillStyle=color;ctx.fillRect(u.x-20,u.y-29,40*u.hp/100,5);
    if(!u.team && !u.i) {ctx.fillStyle="#ffdf89";ctx.font="bold 12px system-ui";ctx.textAlign="center";ctx.fillText("YOU",u.x,u.y-35);}
    if(u.gems) diamond(ctx,u.x+18,u.y-19,7,"#64ffe0");
  }
  for(const s of g.shots) {
    ctx.save();ctx.shadowBlur=14;ctx.shadowColor=s.team?"#ff8478":"#68ffe0";
    ctx.fillStyle=ctx.shadowColor;ctx.beginPath();ctx.arc(s.x,s.y,5,0,Math.PI*2);ctx.fill();ctx.restore();
  }
  for(const p of g.sparks) {ctx.globalAlpha=Math.max(0,p.life*2);ctx.fillStyle=p.color;ctx.fillRect(p.x,p.y,4,4);}
  ctx.globalAlpha=1;
}
export default function TeamArena() {
  const canvas=useRef(null), game=useRef(null);
  const [map,setMap]=useState("prism"),[mode,setMode]=useState("gems"),[running,setRunning]=useState(false);
  const [hud,setHud]=useState({scores:[0,0],status:"ready",time:0});
  function start() {game.current=makeGame(map,mode);setHud({scores:[0,0],status:"playing",time:0});setRunning(true);}
  useEffect(()=>{
    if(!running) return;
    const ctx=canvas.current.getContext("2d");let frame,prev=0,paint=0;
    const art=new Image();art.src="/images/arena-world.png";
    const down=e=>{if(/INPUT|SELECT|TEXTAREA|BUTTON/.test(e.target.tagName))return;
      const k=e.key.toLowerCase();if(["w","a","s","d","arrowup","arrowdown","arrowleft","arrowright"," "].includes(k)){e.preventDefault();game.current.keys.add(k);}};
    const up=e=>game.current?.keys.delete(e.key.toLowerCase());
    const blur=()=>{game.current?.keys.clear();if(game.current)game.current.firing=false;};
    function tick(t) {
      const g=game.current,dt=prev?Math.min(.035,(t-prev)/1000):0;prev=t;
      if(g.status==="playing") update(g,dt);
      draw(ctx,g,art);
      if(t-paint>200 || g.status!=="playing") {setHud({scores:[...g.scores],status:g.status,time:Math.ceil(g.time),hold:g.hold,respawn:g.units[0].respawn});paint=t;}
      if(g.status==="playing") frame=requestAnimationFrame(tick);
    }
    window.addEventListener("keydown",down);window.addEventListener("keyup",up);window.addEventListener("blur",blur);
    frame=requestAnimationFrame(tick);
    return ()=>{cancelAnimationFrame(frame);window.removeEventListener("keydown",down);window.removeEventListener("keyup",up);window.removeEventListener("blur",blur);};
  },[running]);
  function point(e) {
    if(!game.current || !canvas.current) return;
    const r=canvas.current.getBoundingClientRect();
    game.current.pointer={x:(e.clientX-r.left)*W/r.width,y:(e.clientY-r.top)*H/r.height};
  }
  return <section className="world-panel team-arena">
    <p className="feature-kicker"><LocalText>CHAINBOUND · TEAM ARENA</LocalText></p><h2><LocalText>3v3 Team Trials</LocalText></h2>
    <p><LocalText>Play with two AI allies against three AI rivals. These training matches do not affect ranked duels.</LocalText></p>
    {!running && <div className="world-tabs">
      <label>Map <select value={map} onChange={e=>setMap(e.target.value)}>{Object.entries(arenas).map(([k,v])=><option key={k} value={k}>{v.name}</option>)}</select></label>
      <label>Mode <select value={mode} onChange={e=>setMode(e.target.value)}><option value="gems"><LocalText>Crystal Rush</LocalText></option><option value="zone"><LocalText>Network Zone</LocalText></option></select></label>
      <button onClick={start}><LocalText>Start 3v3</LocalText></button>
    </div>}
    {running && <>
      <div className="battle-status"><strong>Teal {Math.floor(hud.scores[0])}</strong><strong>Coral {Math.floor(hud.scores[1])}</strong>
        <span>{hud.time}s / 150s</span>{hud.hold>0 && mode==="gems" && <span>Hold {Math.ceil(8-hud.hold)}s</span>}</div>
      <canvas ref={canvas} width={W} height={H} tabIndex={0} aria-label="3v3 training arena"
        onPointerMove={point} onPointerDown={e=>{point(e);game.current.firing=true;e.currentTarget.setPointerCapture(e.pointerId);e.currentTarget.focus();}}
        onPointerUp={()=>{game.current.firing=false;}} onPointerCancel={()=>{game.current.firing=false;}}/>
      <p><LocalText>WASD / arrows to move · Hold pointer to cast toward it · Space casts at the nearest rival.</LocalText></p>
      {hud.respawn>0 && <p>Reforming in {Math.ceil(hud.respawn)}s</p>}
      {hud.status!=="playing" && <p role="status">{hud.status==="won"?"Victory":hud.status==="lost"?"Defeat":"Draw"}</p>}
      <button onClick={()=>{setRunning(false);game.current=null;}}>{hud.status==="playing"?"Leave match":"Choose another match"}</button>
    </>}
    <p><LocalText>Crystal Rush · Collect 10 crystals and hold them for 8 seconds. Network Zone · Control the center to reach 100.</LocalText></p>
  </section>;
}
