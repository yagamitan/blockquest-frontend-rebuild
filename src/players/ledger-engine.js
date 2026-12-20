export const W = 960, H = 540;
const FLOOR = 480, LENGTH = 2480;
const layouts = [
  [[320,385,150],[580,320,140],[850,380,170],[1150,300,150],[1420,365,180],[1720,315,150]],
  [[270,370,140],[530,300,155],[810,355,130],[1050,285,170],[1360,340,150],[1660,280,160]],
  [[300,390,150],[560,315,130],[790,270,140],[1080,350,150],[1370,290,180],[1690,360,150]]
];
const clamp = (v,a,b) => Math.max(a,Math.min(b,v));
export function newLedger() {
  return { status:"playing", stage:0, score:0, lives:3, time:0, camera:0, particles:[], ...build(0) };
}
function build(stage) {
  const platforms = layouts[stage].map(([x,y,w]) => ({x,y,w,h:20}));
  const enemies = [470,760,1050,1340,1630,1900].map((x,i) => ({
    x, home:x, y:FLOOR-32, hp:2+stage, dir:i%2 ? -1:1, cooldown:0
  }));
  return { platforms, enemies, boss:{x:2170,y:FLOOR-68,hp:8+stage*3,dir:-1,cooldown:0},
    gems:platforms.map(p => ({x:p.x+p.w/2,y:p.y-24,taken:false})),
    player:{x:75,y:FLOOR-46,vx:0,vy:0,dir:1,ground:true,hp:5,inv:1,attack:0,attackCd:0,dash:0,dashCd:0,coyote:0},
    checkpoint:75, hazards:stage ? [960,1530] : [980,1530] };
}
function burst(g,x,y,color,n=12) {
  for (let i=0;i<n;i++) {
    const a=Math.random()*Math.PI*2, speed=45+Math.random()*155;
    g.particles.push({x,y,vx:Math.cos(a)*speed,vy:Math.sin(a)*speed-55,life:.45,color});
  }
}
export function nextLedger(g) {
  if (g.status !== "clear") return;
  if (g.stage === 2) { g.status="won"; return; }
  g.stage++; Object.assign(g,build(g.stage)); g.camera=0; g.status="playing";
}
export function updateLedger(g,dt,input) {
  if (g.status !== "playing") return;
  g.time+=dt;
  const p=g.player, k=input.keys, press=input.pressed;
  const left=k.left||k.a||k.ArrowLeft, right=k.right||k.d||k.ArrowRight;
  p.inv=Math.max(0,p.inv-dt); p.attackCd=Math.max(0,p.attackCd-dt);
  p.attack=Math.max(0,p.attack-dt); p.dash=Math.max(0,p.dash-dt); p.dashCd=Math.max(0,p.dashCd-dt);
  p.coyote=p.ground ? .1 : Math.max(0,p.coyote-dt);
  if (left || right) p.dir=right ? 1 : -1;
  if ((press.jump||press.w||press.ArrowUp||press[" "]) && p.coyote>0) {
    p.vy=-490; p.ground=false; p.coyote=0; burst(g,p.x+14,p.y+46,"#6df6dd",7);
  }
  if ((press.dash||press.Shift||press.k) && !p.dashCd) {
    p.dash=.18; p.dashCd=1.4; p.inv=Math.max(p.inv,.22);
  }
  if ((k.attack||k.j||k.z) && !p.attackCd) {
    p.attack=.18; p.attackCd=.34;
    const hit = e => e.hp>0 && Math.abs(e.y+22-(p.y+24))<55 &&
      (e.x+15-(p.x+14))*p.dir > -12 && (e.x+15-(p.x+14))*p.dir < 77;
    for (const e of [...g.enemies,g.boss]) if (hit(e)) {
      e.hp--; burst(g,e.x+15,e.y+16,"#ffd573",9);
      if (!e.hp) { g.score+=e===g.boss ? 800:120; burst(g,e.x+15,e.y+16,"#7cffe5",24); }
    }
  }
  const oldY=p.y, oldBottom=p.y+46;
  p.vx=p.dash ? p.dir*740 : (Number(!!right)-Number(!!left))*225;
  p.x=clamp(p.x+p.vx*dt,0,LENGTH-28);
  if (p.dash && Math.random()<.7) burst(g,p.x+14,p.y+24,"#64fce2",2);
  p.vy=Math.min(720,p.vy+1250*dt); p.y+=p.vy*dt; p.ground=false;
  for (const surface of [...g.platforms,{x:0,y:FLOOR,w:LENGTH}]) {
    if (p.vy>=0 && oldBottom<=surface.y+2 && p.y+46>=surface.y &&
      p.x+28>surface.x && p.x<surface.x+surface.w) {
      p.y=surface.y-46; p.vy=0; p.ground=true;
    }
  }
  if (p.ground && p.x>900) g.checkpoint=Math.max(g.checkpoint,p.x>1700?1740:920);
  for (const gem of g.gems) if (!gem.taken && Math.abs(p.x+14-gem.x)<30 && Math.abs(p.y+23-gem.y)<40) {
    gem.taken=true; g.score+=50; burst(g,gem.x,gem.y,"#59fce1");
  }
  for (const e of [...g.enemies,g.boss]) {
    if (e.hp<=0) continue;
    if (e===g.boss) {
      if (Math.abs(p.x-e.x)<330) e.dir=p.x<e.x?-1:1;
      e.x=clamp(e.x+e.dir*(65+g.stage*15)*dt,1980,2390);
    } else {
      e.x+=e.dir*(55+g.stage*12)*dt;
      if (Math.abs(e.x-e.home)>65) e.dir*=-1;
    }
    const ew=e===g.boss?55:30, eh=e===g.boss?68:32;
    if (!p.inv && p.x+25>e.x && p.x<e.x+ew && p.y+43>e.y && p.y<e.y+eh) hurt(g);
  }
  if (!p.inv && p.y+46>FLOOR-7 && g.hazards.some(x=>p.x+25>x && p.x<x+40)) hurt(g);
  if (p.y>H+70) { p.hp=0; hurt(g); }
  if (p.x>2395 && g.boss.hp<=0) { g.status="clear"; g.score+=300; }
  g.camera=clamp(p.x-300,0,LENGTH-W);
  for (const q of g.particles) { q.x+=q.vx*dt; q.y+=q.vy*dt; q.vy+=350*dt; q.life-=dt; }
  g.particles=g.particles.filter(q=>q.life>0).slice(-160);
}
function hurt(g) {
  const p=g.player;
  p.hp--; p.inv=1.4; burst(g,p.x+14,p.y+24,"#ff7878");
  if (p.hp<=0) {
    g.lives--;
    if (!g.lives) { p.hp=0; g.status="lost"; return; }
    p.hp=5; p.x=g.checkpoint; p.y=FLOOR-46; p.vy=0;
  } else p.vy=-220;
}
