import { WIDTH, HEIGHT } from "./void-patrol-engine";

function polygon(ctx, points, fill, stroke, width = 1) {
  ctx.beginPath(); ctx.moveTo(...points[0]);
  for (const point of points.slice(1)) ctx.lineTo(...point);
  ctx.closePath(); if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke(); }
}
function circle(ctx, x, y, r, fill, stroke) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.stroke(); }
}
function glow(ctx, x, y, radius, color) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, radius);
  g.addColorStop(0, color); g.addColorStop(1, "transparent");
  ctx.fillStyle = g; ctx.fillRect(x-radius, y-radius, radius*2, radius*2);
}
function star(i) { return ((Math.sin(i * 78.233 + 19.17) * 43758.5453) % 1 + 1) % 1; }
function backdrop(ctx, time, artwork) {
  if (artwork?.complete && artwork.naturalWidth) {
    ctx.drawImage(artwork, 0, 0, WIDTH, HEIGHT);
    for (let i=0; i<55; i++) {
      const x=star(i+10)*WIDTH, y=(star(i+220)*HEIGHT+time*(8+star(i+480)*15))%HEIGHT;
      ctx.globalAlpha=.15+.22*(Math.sin(time*2+i)+1)/2;
      circle(ctx,x,y,.8+star(i+600),i%5?"#b6f7ec":"#ffe4a1");
    }
    ctx.globalAlpha=1;
    return;
  }
  const bg = ctx.createLinearGradient(0, 0, WIDTH, HEIGHT);
  bg.addColorStop(0, "#071126"); bg.addColorStop(.5, "#102d42"); bg.addColorStop(1, "#080f26");
  ctx.fillStyle = bg; ctx.fillRect(0, 0, WIDTH, HEIGHT);
  glow(ctx, 190, 140, 290, "#512b7555"); glow(ctx, 735, 210, 310, "#087a8955");
  ctx.save();
  ctx.translate(795, 104);
  const planet = ctx.createRadialGradient(-22, -25, 5, 0, 0, 57);
  planet.addColorStop(0, "#66c0c6"); planet.addColorStop(.5, "#245b78"); planet.addColorStop(1, "#112340");
  circle(ctx, 0, 0, 52, planet, "#52c9cc66");
  ctx.rotate(-.3); ctx.beginPath(); ctx.ellipse(0, 9, 80, 12, 0, 0, Math.PI * 2);
  ctx.strokeStyle = "#81e5db88"; ctx.lineWidth = 3; ctx.stroke(); ctx.restore();
  for (let i = 0; i < 145; i++) {
    const x = star(i + 10) * WIDTH, y = (star(i + 220) * HEIGHT + time * (8 + star(i + 480) * 20)) % HEIGHT;
    ctx.globalAlpha = .3 + .5 * (Math.sin(time * 1.8 + i) + 1) / 2;
    circle(ctx, x, y, .7 + star(i + 600) * 1.5, i % 6 ? "#b6d6ed" : "#f8cb76");
  }
  ctx.globalAlpha = 1;
  // Distant network citadel and its illuminated transmission towers.
  ctx.save();
  const horizon = ctx.createLinearGradient(0, 195, 0, 263);
  horizon.addColorStop(0, "#143348"); horizon.addColorStop(1, "#163e50");
  ctx.fillStyle = horizon;
  for (let i=0; i<48; i++) {
    const x=i*22-10, h=12+star(i+820)*43, w=12+star(i+890)*12;
    ctx.fillRect(x, 250-h, w, h+5);
    ctx.fillStyle = "#46a7a980";
    for (let j=0; j<Math.floor(h/10); j++) ctx.fillRect(x+3, 246-h+j*9, 2, 3);
    ctx.fillStyle = horizon;
  }
  for (const x of [115, 405, 665]) {
    polygon(ctx, [[x-15,250],[x-9,204],[x,174],[x+9,204],[x+15,250]], "#163c50", "#3a8290", 1);
    circle(ctx,x,177,2+Math.sin(time*2+x)*.6,"#f8c979");
    ctx.strokeStyle="#54c6bd55"; ctx.beginPath(); ctx.ellipse(x,205,15,4,0,0,Math.PI*2); ctx.stroke();
  }
  ctx.restore();
  ctx.strokeStyle = "#2d9baf22"; ctx.lineWidth = 1;
  for (let x = -500; x < WIDTH + 500; x += 65) {
    ctx.beginPath(); ctx.moveTo(WIDTH / 2 + (x - WIDTH / 2) * .18, 250); ctx.lineTo(x, HEIGHT); ctx.stroke();
  }
  for (let i = 0; i < 14; i++) {
    const n = (i / 14 + time * .1) % 1, y = 250 + n * n * 290;
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(WIDTH, y); ctx.stroke();
  }
}
function ship(ctx, p, time, sprites) {
  ctx.save(); ctx.translate(p.x, p.y);
  if (sprites?.player) {
    if (p.inv > 0 && Math.floor(time*12)%2) ctx.globalAlpha=.55;
    glow(ctx,0,22,28,"#39e8ee77");
    const flame=12+Math.sin(time*38)*4;
    polygon(ctx,[[-6,18],[0,29+flame],[6,18]],"#45ecdb");
    ctx.drawImage(sprites.player,-32,-32,64,60);
    if (p.shield > 0 || p.dash > 2.5) {
      ctx.beginPath(); ctx.ellipse(0,0,36,38,0,0,Math.PI*2);
      ctx.strokeStyle="#6ef7e7"; ctx.lineWidth=2; ctx.stroke();
    }
    ctx.restore(); return;
  }
  ctx.scale(1.23, 1.23);
  if (p.inv > 0 && Math.floor(time * 12) % 2) ctx.globalAlpha = .55;
  const flame = 14 + Math.sin(time * 38) * 4;
  glow(ctx, 0, 20, 30, "#33eaff77");
  polygon(ctx, [[-7,13],[0,22+flame],[7,13]], "#43f0e1");
  polygon(ctx, [[-3,14],[0,25+flame*.5],[3,14]], "#fff0a0");
  const hull = ctx.createLinearGradient(-20, -15, 22, 18);
  hull.addColorStop(0, "#ffe6a0"); hull.addColorStop(.4, "#cc8936"); hull.addColorStop(1, "#69412b");
  polygon(ctx, [[0,-29],[12,-8],[26,9],[24,18],[9,12],[0,18],[-9,12],[-24,18],[-26,9],[-12,-8]], hull, "#fff0b0", 1.8);
  polygon(ctx, [[0,-23],[8,-5],[6,11],[-6,11],[-8,-5]], "#16445a", "#55e5d7", 1.5);
  circle(ctx, 0, -4, 6, "#59dccc", "#dcfff0");
  polygon(ctx, [[-12,0],[-20,10],[-11,7]], "#124356", "#63dbd2");
  polygon(ctx, [[12,0],[20,10],[11,7]], "#124356", "#63dbd2");
  ctx.strokeStyle="#ffda7c"; ctx.lineWidth=1.6;
  for (const side of [-1,1]) {
    ctx.beginPath(); ctx.moveTo(side*10,-7); ctx.lineTo(side*19,5); ctx.lineTo(side*18,13); ctx.stroke();
    circle(ctx,side*19,9,2.5,"#8effe2");
  }
  ctx.strokeStyle="#e6fbff"; ctx.beginPath(); ctx.moveTo(-3,-12); ctx.lineTo(0,-16); ctx.lineTo(3,-12); ctx.stroke();
  if (p.shield > 0 || p.dash > 2.5) {
    ctx.beginPath(); ctx.ellipse(0, 0, 32, 36, 0, 0, Math.PI * 2);
    ctx.strokeStyle = "#6ef7e7"; ctx.lineWidth = 2; ctx.stroke(); glow(ctx, 0, 0, 40, "#33eaff22");
  }
  ctx.restore();
}
function foe(ctx, e, time, sprites) {
  ctx.save(); ctx.translate(e.x, e.y);
  const boss = e.type === "boss", scale = boss ? 2.5 : e.type === "sentinel" ? 1.2 : 1;
  if (sprites?.enemy) {
    const width = boss ? 145 : e.type === "sentinel" ? 60 : e.type === "raider" ? 48 : 42;
    glow(ctx,0,0,width*.6,boss?"#ff8b3544":"#ef426a33");
    ctx.rotate(boss ? Math.sin(time*1.5)*.035 : Math.sin(time*3+e.phase)*.08);
    if (e.type === "sentinel") ctx.filter="hue-rotate(28deg)";
    ctx.drawImage(sprites.enemy,-width/2,-width*.46,width,width*.92);
    ctx.restore();
    if (e.hp < e.maxHp) {
      const w=boss?130:30;
      ctx.fillStyle="#25182c"; ctx.fillRect(e.x-w/2,e.y-e.radius-8,w,4);
      ctx.fillStyle=boss?"#ffb44c":"#ff638c"; ctx.fillRect(e.x-w/2,e.y-e.radius-8,w*e.hp/e.maxHp,4);
    }
    return;
  }
  ctx.scale(scale*1.18, scale*1.18);
  const color = boss ? "#ffb44c" : e.type === "sentinel" ? "#bf86ff" : "#ff638c";
  glow(ctx, 0, 0, 32, boss ? "#ff8b3555" : "#ef426a44");
  polygon(ctx, [[0,21],[-9,8],[-25,1],[-20,-13],[-8,-8],[0,-16],[8,-8],[20,-13],[25,1],[9,8]], "#35223f", color, 2);
  polygon(ctx, [[0,15],[-7,0],[0,-8],[7,0]], color, "#ffe2a3", 1);
  circle(ctx, 0, 0, 3 + Math.sin(time*5)*.5, "#fff1c7");
  for (const side of [-1,1]) {
    polygon(ctx, [[side*9,-6],[side*17,-10],[side*20,-2],[side*11,2]], "#58334d", color, 1);
    circle(ctx,side*15,-3,2.2,"#ffd791");
    ctx.strokeStyle=color; ctx.lineWidth=1;
    ctx.beginPath(); ctx.moveTo(side*4,8); ctx.lineTo(side*8,3); ctx.stroke();
  }
  if (boss) {
    ctx.strokeStyle="#ffcf7c"; ctx.lineWidth=1;
    ctx.beginPath(); ctx.ellipse(0,0,29,12,Math.sin(time*1.8)*.18,0,Math.PI*2); ctx.stroke();
  }
  ctx.restore();
  if (e.hp < e.maxHp) {
    const w = boss ? 130 : 30;
    ctx.fillStyle = "#25182c"; ctx.fillRect(e.x-w/2, e.y-e.radius-8, w, 4);
    ctx.fillStyle = color; ctx.fillRect(e.x-w/2, e.y-e.radius-8, w * e.hp/e.maxHp, 4);
  }
}
export function renderPatrol(ctx, game, artwork, sprites) {
  ctx.clearRect(0, 0, WIDTH, HEIGHT);
  backdrop(ctx, game.time, artwork);
  ctx.save();
  if (game.shake > 0) ctx.translate(Math.sin(game.time*130)*game.shake, Math.cos(game.time*97)*game.shake*.5);
  for (const q of game.particles) {
    ctx.globalAlpha = Math.min(1, q.life / q.max);
    circle(ctx, q.x, q.y, q.size, q.color);
  }
  ctx.globalAlpha = 1;
  for (const s of game.shots) {
    ctx.fillStyle = "#5affdf"; ctx.fillRect(s.x-2, s.y, 4, 15);
    ctx.fillStyle = "#eaffdf"; ctx.fillRect(s.x-1, s.y, 2, 10);
  }
  for (const s of game.hostile) {
    glow(ctx, s.x, s.y, 12, "#ff427b88"); circle(ctx, s.x, s.y, 5, "#ff658f", "#ffe6ad");
  }
  for (const e of game.enemies) foe(ctx, e, game.time, sprites);
  for (const d of game.drops) {
    ctx.save(); ctx.translate(d.x, d.y); ctx.rotate(Math.sin(game.time*3)*.15);
    const color = d.kind === "repair" ? "#79f5a6" : d.kind === "shield" ? "#5cbcff" : "#ffc965";
    glow(ctx, 0, 0, 24, color + "66");
    polygon(ctx, [[0,-15],[13,-7],[13,7],[0,15],[-13,7],[-13,-7]], "#18394b", color, 2);
    ctx.fillStyle = color; ctx.font = "bold 17px sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText(d.kind === "repair" ? "+" : d.kind === "shield" ? "S" : "P", 0, 1); ctx.restore();
  }
  if (game.player.hp > 0) ship(ctx, game.player, game.time, sprites);
  ctx.restore();
  if (game.transition > 0) {
    ctx.fillStyle = "#fff0ba"; ctx.font = "bold 28px Georgia"; ctx.textAlign = "center";
    ctx.fillText("WAVE " + game.wave, WIDTH/2, HEIGHT/2);
  }
}
