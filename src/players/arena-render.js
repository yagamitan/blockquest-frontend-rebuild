import { cover } from "./arena-engine";

function ship(c,img,x,y,angle,size,color,t) {
  c.save();c.translate(x,y);c.rotate(angle+Math.PI/2);
  const glow=c.createRadialGradient(0,size*.3,0,0,size*.3,size*.45);
  glow.addColorStop(0,color);glow.addColorStop(1,"transparent");c.fillStyle=glow;
  c.fillRect(-size/2,-size/2,size,size*1.2);
  if(img?.complete&&img.naturalWidth) c.drawImage(img,-size/2,-size/2,size,size);
  else {c.fillStyle=color;c.beginPath();c.moveTo(0,-size/2);c.lineTo(size/2,size/2);
    c.lineTo(0,size/3);c.lineTo(-size/2,size/2);c.fill();}
  c.restore();
}
export function renderArena(c,g,art,t) {
  const bg=c.createLinearGradient(0,0,960,540);bg.addColorStop(0,"#11263c");bg.addColorStop(1,"#152f36");
  c.fillStyle=bg;c.fillRect(0,0,960,540);
  if(art.world?.complete&&art.world.naturalWidth)c.drawImage(art.world,0,0,960,540);
  c.fillStyle="#07152255";c.fillRect(0,0,960,540);
  c.save();c.strokeStyle="#66e2d255";c.lineWidth=2;
  c.strokeRect(30,30,900,480);c.restore();
  for(const b of cover) {
    c.fillStyle="#050e18aa";c.fillRect(b.x+6,b.y+9,b.w,b.h);
    const grad=c.createLinearGradient(b.x,b.y,b.x+b.w,b.y+b.h);
    grad.addColorStop(0,"#345a66");grad.addColorStop(1,"#142633");
    c.fillStyle=grad;c.fillRect(b.x,b.y,b.w,b.h);
    c.strokeStyle="#c49c60";c.lineWidth=2;c.strokeRect(b.x,b.y,b.w,b.h);
    c.strokeStyle="#56c9b5";c.lineWidth=2;c.strokeRect(b.x+7,b.y+7,b.w-14,b.h-14);
    c.fillStyle="#84e3d0";for(let i=0;i<3;i++)c.fillRect(b.x+17+i*24,b.y+b.h/2,13,3);
  }
  if(!g)return;
  for(const d of g.drops){c.save();c.translate(d.x,d.y);c.rotate(t*2);
    c.shadowColor="#ffe18a";c.shadowBlur=12;c.fillStyle="#f9c567";c.fillRect(-5,-5,10,10);c.restore();}
  for(const s of g.shots) {
    const col=s.team?"#ff718d":"#6dffe0";
    c.save();c.strokeStyle=col;c.shadowColor=col;c.shadowBlur=12;c.lineWidth=s.team?5:4;
    c.beginPath();c.moveTo(s.x,s.y);c.lineTo(s.x-s.vx*.025,s.y-s.vy*.025);c.stroke();c.restore();
  }
  for(const e of g.enemies) if(e.hp>0) {
    const angle=Math.atan2(g.player.y-e.y,g.player.x-e.x);
    ship(c,art.enemy,e.x,e.y,angle,e.boss?82:44,"#f772a5",t);
    const w=e.boss?70:34;c.fillStyle="#171727";c.fillRect(e.x-w/2,e.y-w/2-9,w,4);
    c.fillStyle="#fb8397";c.fillRect(e.x-w/2,e.y-w/2-9,w*e.hp/e.max,4);
  }
  const p=g.player;
  if(!p.inv||Math.floor(t*12)%2===0)ship(c,art.player,p.x,p.y,p.angle,50,"#5af8d1",t);
  for(const s of g.sparks){c.globalAlpha=Math.max(0,s.life/.45);c.fillStyle=s.color;c.fillRect(s.x,s.y,4,4);}
  c.globalAlpha=1;
}
