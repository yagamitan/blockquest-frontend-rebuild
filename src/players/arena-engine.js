const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const cover=[{x:245,y:130,w:100,h:70},{x:615,y:340,w:100,h:70},
  {x:245,y:340,w:100,h:70},{x:615,y:130,w:100,h:70}];
const solid=(x,y,r)=>x<30+r||x>930-r||y<30+r||y>510-r||
  cover.some(b=>x+r>b.x&&x-r<b.x+b.w&&y+r>b.y&&y-r<b.y+b.h);
function wave(n) {
  return Array.from({length:n===2?1:4+n*2},(_,i)=>{
    const boss=n===2, x=boss?480:90+(i*173)%780, y=boss?85:(i%2?65:475);
    return {x,y,hp:boss?24:2+n,max:boss?24:2+n,boss,cd:1+i*.22,phase:i};
  });
}
export function newArena() {
  return {status:"playing",stage:0,score:0,time:0,player:{x:480,y:270,hp:5,angle:-Math.PI/2,
    dash:0,charge:0,inv:1,speed:190,rate:.22}, enemies:wave(0), shots:[], sparks:[], drops:[], fire:0};
}
function spark(g,x,y,color,count=10) {
  for(let i=0;i<count;i++){const a=Math.random()*Math.PI*2,v=40+Math.random()*140;
    g.sparks.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:.45,color});}
}
export function chooseArena(g,choice) {
  if(g.status!=="upgrade") return;
  if(choice==="speed") g.player.speed+=35;
  if(choice==="rate") g.player.rate=Math.max(.1,g.player.rate*.75);
  if(choice==="heal") g.player.hp=Math.min(5,g.player.hp+2);
  g.stage++;g.enemies=wave(g.stage);g.shots=[];g.drops=[];g.status="playing";g.player.inv=1.5;
}
export function updateArena(g,dt,input) {
  if(g.status!=="playing") return;
  g.time+=dt;
  const p=g.player,k=input.keys,press=input.pressed;
  let dx=Number(!!(k.d||k.ArrowRight||k.right))-Number(!!(k.a||k.ArrowLeft||k.left));
  let dy=Number(!!(k.s||k.ArrowDown||k.down))-Number(!!(k.w||k.ArrowUp||k.up));
  const len=Math.hypot(dx,dy); if(len){dx/=len;dy/=len;}
  if(input.aim) p.angle=Math.atan2(input.aim.y-p.y,input.aim.x-p.x);
  else if(len) p.angle=Math.atan2(dy,dx);
  p.inv=Math.max(0,p.inv-dt);p.dash=Math.max(0,p.dash-dt);p.charge=Math.max(0,p.charge-dt);
  if((press[" "]||press.k||press.Shift||press.dash)&&!p.charge) {
    p.dash=.17;p.charge=1.6;p.inv=Math.max(p.inv,.25);
    p.dashX=len?dx:Math.cos(p.angle);p.dashY=len?dy:Math.sin(p.angle);
  }
  const speed=p.dash?690:p.speed;
  if(p.dash){dx=p.dashX;dy=p.dashY;spark(g,p.x,p.y,"#55e9d1",2);}
  if(!solid(p.x+dx*speed*dt,p.y,13))p.x+=dx*speed*dt;
  if(!solid(p.x,p.y+dy*speed*dt,13))p.y+=dy*speed*dt;
  g.fire-=dt;
  if(g.fire<=0) {
    const a=p.angle;g.shots.push({x:p.x+Math.cos(a)*22,y:p.y+Math.sin(a)*22,
      vx:Math.cos(a)*510,vy:Math.sin(a)*510,life:1.3,team:0});
    g.fire=p.rate;
  }
  for(const e of g.enemies) {
    if(e.hp<=0)continue;
    const a=Math.atan2(p.y-e.y,p.x-e.x),speed=e.boss?52:65+g.stage*14;
    const vx=Math.cos(a)*speed*dt,vy=Math.sin(a)*speed*dt,r=e.boss?26:15;
    if(Math.hypot(p.x-e.x,p.y-e.y)>95) {
      if(!solid(e.x+vx,e.y,r)) e.x+=vx;
      if(!solid(e.x,e.y+vy,r)) e.y+=vy;
    }
    e.cd-=dt;
    if(e.cd<=0) {
      const spread=e.boss?[-.38,-.19,0,.19,.38]:[0];
      for(const off of spread)g.shots.push({x:e.x,y:e.y,vx:Math.cos(a+off)*180,
        vy:Math.sin(a+off)*180,life:3,team:1});
      e.cd=e.boss?.85:1.8;
    }
  }
  for(const s of g.shots) {
    s.x+=s.vx*dt;s.y+=s.vy*dt;s.life-=dt;
    if(solid(s.x,s.y,2)){s.life=0;continue;}
    if(s.team===0) {
      const e=g.enemies.find(e=>e.hp>0&&Math.hypot(e.x-s.x,e.y-s.y)<(e.boss?31:19));
      if(e){s.life=0;e.hp--;spark(g,s.x,s.y,"#66ffe4",4);
        if(!e.hp){g.score+=e.boss?1500:150;spark(g,e.x,e.y,"#ffbd67",20);
          g.drops.push({x:e.x,y:e.y,life:12});}}
    } else if(!p.inv&&Math.hypot(p.x-s.x,p.y-s.y)<15) {
      s.life=0;p.hp--;p.inv=1.1;spark(g,p.x,p.y,"#ff777b",16);
      if(p.hp<=0){g.status="lost";return;}
    }
  }
  for(const d of g.drops) {
    d.life-=dt;
    if(Math.hypot(p.x-d.x,p.y-d.y)<25){d.life=0;g.score+=50;p.hp=Math.min(5,p.hp+1);spark(g,d.x,d.y,"#ffda78",8);}
  }
  g.shots=g.shots.filter(s=>s.life>0).slice(-250);
  g.drops=g.drops.filter(d=>d.life>0);
  for(const s of g.sparks){s.x+=s.vx*dt;s.y+=s.vy*dt;s.life-=dt;}
  g.sparks=g.sparks.filter(s=>s.life>0).slice(-180);
  if(g.enemies.every(e=>e.hp<=0)) g.status=g.stage===2?"won":"upgrade";
}
export {cover};
