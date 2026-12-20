function ellipse(c,x,y,rx,ry,color,rotation=0) {
  c.fillStyle=color;c.beginPath();c.ellipse(x,y,rx,ry,rotation,0,Math.PI*2);c.fill();
}
function shape(c,points,fill,stroke="#132637") {
  c.beginPath();c.moveTo(...points[0]);for(const p of points.slice(1)) c.lineTo(...p);
  c.closePath();c.fillStyle=fill;c.fill();c.strokeStyle=stroke;c.lineWidth=1.6;c.stroke();
}
export function drawFighter(c,u,t) {
  const enemy=Boolean(u.team), color=enemy?"#ff817c":"#68f1d0";
  const speed=Math.min(1,u.motion||0), phase=t*12+u.i*1.7;
  const step=Math.sin(phase)*speed, bob=Math.abs(Math.cos(phase))*speed*2;
  const attack=Math.max(0,1-u.cool/.62);
  const recoil=u.cool>0.46?(u.cool-.46)/.16:0;
  ellipse(c,u.x,u.y+11,19,7,"#051420aa");
  c.save();c.translate(u.x,u.y-bob);
  c.rotate(step*.055);
  // Cloak follows the stride and trails behind the body.
  const flutter=Math.sin(t*5+u.i)*2+step*3;
  shape(c,[[-11,-10],[-21-flutter,9],[-12,13],[0,10],[12,15],[17,8],[10,-10]],enemy?"#79384c":"#493774");
  c.strokeStyle="#e0b86b";c.lineWidth=2;c.beginPath();c.moveTo(-20-flutter,9);c.lineTo(-12,13);c.lineTo(0,10);c.lineTo(12,15);c.stroke();
  for(const side of [-1,1]) {
    c.save();c.translate(side*6,5);c.rotate(side*step*.65);
    ellipse(c,0,5,4,7,"#25334b");
    ellipse(c,0,11,6,3.5,"#152436");
    c.fillStyle="#d6a85f";c.fillRect(-4,6,8,2);c.restore();
  }
  const body=c.createLinearGradient(-10,-10,12,10);
  body.addColorStop(0,enemy?"#bf6875":"#437e94");body.addColorStop(1,"#25304e");
  ellipse(c,0,-2,12,12,body);
  c.fillStyle="#e4bd74";c.fillRect(-10,3,20,3);
  const facing=Math.cos(u.angle);
  for(const side of [-1,1]) {
    c.save();c.translate(side*11,-5);c.rotate(side*(step*.45+recoil*.9));
    ellipse(c,0,5,4,7,enemy?"#b15a68":"#42658b");
    ellipse(c,0,10,4,4,"#eac7a4");c.restore();
  }
  const hood=c.createLinearGradient(-13,-23,10,-5);
  hood.addColorStop(0,enemy?"#d37983":"#8370af");hood.addColorStop(1,enemy?"#683247":"#302650");
  ellipse(c,0,-14,12,12,hood);
  c.strokeStyle="#e9c47c";c.lineWidth=2.4;c.beginPath();c.arc(0,-14,10,Math.PI*.9,Math.PI*2.05);c.stroke();
  ellipse(c,facing*2,-12,7.5,6,"#f2d4af");
  ellipse(c,facing*2-3,-13,1.3,2,"#18283c");ellipse(c,facing*2+3,-13,1.3,2,"#18283c");
  c.strokeStyle="#9b5b51";c.lineWidth=1;c.beginPath();c.arc(facing*2,-10,2,0,Math.PI);c.stroke();
  c.restore();
  // Aim and cast effects stay aligned with the actual firing direction.
  c.save();c.translate(u.x,u.y);c.rotate(u.angle);
  c.shadowColor=color;c.shadowBlur=10;
  ellipse(c,18-recoil*3,0,4,4,color);
  if(recoil>0) {
    c.globalAlpha=recoil;c.strokeStyle=color;c.lineWidth=3;
    c.beginPath();c.arc(22,0,8+attack*12,-.8,.8);c.stroke();
  }
  c.restore();
}
