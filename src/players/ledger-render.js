import { W, H } from "./ledger-engine";

function poly(c,points,fill,stroke) {
  c.beginPath(); points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y)); c.closePath();
  c.fillStyle=fill; c.fill(); if(stroke){c.strokeStyle=stroke;c.stroke();}
}
export function renderLedger(c,g,art) {
  const cam=g.camera;
  c.clearRect(0,0,W,H);
  const sky=c.createLinearGradient(0,0,0,H); sky.addColorStop(0,"#102340");sky.addColorStop(1,"#317c82");
  c.fillStyle=sky;c.fillRect(0,0,W,H);
  if(art.world?.complete && art.world.naturalWidth) {
    const sw=art.world.naturalWidth*.65, sh=art.world.naturalHeight;
    const sx=(cam/(2480-W))*(art.world.naturalWidth-sw);
    c.drawImage(art.world,sx,0,sw,sh,0,0,W,H);
  }
  c.save();c.translate(-cam,0);
  const stone=c.createLinearGradient(0,480,0,540);stone.addColorStop(0,"#385a62");stone.addColorStop(1,"#11182c");
  c.fillStyle=stone;c.fillRect(0,480,2480,60);
  function ledge(x,y,w) {
    poly(c,[[x,y],[x+w,y],[x+w-7,y+18],[x+8,y+18]],"#244650","#79b8ad");
    c.fillStyle="#d6a64f";c.fillRect(x,y,w,3);
    c.fillStyle="#46d9c0";c.fillRect(x+6,y+5,w-12,2);
    for(let i=x+12;i<x+w-8;i+=29) poly(c,[[i,y+10],[i+5,y+14],[i+10,y+10]],"#56747a");
  }
  ledge(0,480,2480);g.platforms.forEach(p=>ledge(p.x,p.y,p.w));
  g.hazards.forEach(x=>{
    for(let i=0;i<4;i++) poly(c,[[x+i*10,480],[x+i*10+5,466],[x+i*10+10,480]],"#de7065","#ffd29a");
  });
  const t=g.time;
  for(const gem of g.gems) if(!gem.taken) {
    const y=gem.y+Math.sin(t*3+gem.x)*4;
    c.save();c.shadowColor="#50efda";c.shadowBlur=16;
    poly(c,[[gem.x,y-11],[gem.x+8,y],[gem.x,y+11],[gem.x-8,y]],"#57ead4","#dcfff4");c.restore();
  }
  for(const e of [...g.enemies,g.boss]) if(e.hp>0) {
    const boss=e===g.boss, x=e.x+(boss?28:15), y=e.y+(boss?34:16), r=boss?28:15;
    c.save();c.translate(x,y+Math.sin(t*3+e.x)*2);
    c.shadowColor="#e77bca";c.shadowBlur=12;
    poly(c,[[-r,0],[-r*.6,-r*.8],[0,-r],[r*.6,-r*.8],[r,0],[r*.5,r*.8],[0,r],[-r*.5,r*.8]],"#54375f","#f3a8df");
    c.shadowBlur=0;c.fillStyle="#ffca83";c.fillRect(-r*.55,-3,r*1.1,6);
    c.fillStyle="#221c32";c.fillRect(-r,-r-9,r*2,4);c.fillStyle="#f58c90";c.fillRect(-r,-r-9,r*2*e.hp/(boss?8+g.stage*3:2+g.stage),4);c.restore();
  }
  const exit=2410;
  c.save();c.strokeStyle=g.boss.hp<=0?"#74ffe2":"#ad8354";c.lineWidth=5;
  c.strokeRect(exit,410,45,70);c.fillStyle=g.boss.hp<=0?"#4fd5b966":"#2c2639";c.fillRect(exit+4,414,37,62);c.restore();
  const p=g.player;
  if(!p.inv || Math.floor(t*14)%2===0) {
    c.save();c.translate(p.x+14,p.y+23);c.scale(p.dir,1);
    if(art.hero?.complete && art.hero.naturalWidth) c.drawImage(art.hero,-40,-30,80,56);
    else {poly(c,[[-12,20],[-12,-8],[0,-22],[13,-8],[12,20]],"#3bb6a8","#ffe1a1");}
    if(p.attack){c.strokeStyle="#adfff1";c.shadowColor="#66ffe1";c.shadowBlur=15;c.lineWidth=5;
      c.beginPath();c.arc(8,0,39,-1.1,1.1);c.stroke();}
    c.restore();
  }
  for(const q of g.particles){c.globalAlpha=Math.max(0,q.life/.45);c.fillStyle=q.color;c.fillRect(q.x,q.y,4,4);}
  c.globalAlpha=1;c.restore();
}
