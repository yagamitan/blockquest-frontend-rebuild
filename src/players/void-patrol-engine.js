export const WIDTH = 960;
export const HEIGHT = 540;
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const random = (a, b) => a + Math.random() * (b - a);

export function newPatrol() {
  return {
    player: { x: WIDTH / 2, y: HEIGHT - 68, hp: 3, inv: 1.5, dash: 0, shield: 0, power: 0 },
    enemies: [], shots: [], hostile: [], drops: [], particles: [],
    score: 0, wave: 1, time: 0, spawned: 0, spawnClock: 0, fireClock: 0,
    status: "playing", bossSpawned: false, transition: 0, shake: 0,
  };
}

function burst(game, x, y, color, count = 16) {
  for (let i = 0; i < count; i++) {
    const angle = random(0, Math.PI * 2), speed = random(35, 220);
    game.particles.push({ x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed,
      life: random(.25, .7), max: .7, color, size: random(2, 6) });
  }
}

function enemy(game, boss = false) {
  const type = boss ? "boss" : ["drone", "raider", "sentinel"][Math.floor(Math.random() * Math.min(3, game.wave + 1))];
  const hp = boss ? 35 + game.wave * 10 : type === "sentinel" ? 5 : type === "raider" ? 3 : 2;
  game.enemies.push({ x: boss ? WIDTH / 2 : random(50, WIDTH - 50), y: -45,
    home: boss ? WIDTH / 2 : random(65, WIDTH - 65), type, hp, maxHp: hp,
    radius: boss ? 53 : 19, age: 0, fire: random(.8, 2.1), phase: random(0, 6.28) });
}

export function dashPatrol(game) {
  const p = game.player;
  if (game.status !== "playing" || p.dash > 0) return false;
  p.dash = 3; p.inv = .75;
  burst(game, p.x, p.y, "#56f1e1", 24);
  return true;
}

export function updatePatrol(game, dt, input, sound = () => {}) {
  if (game.status !== "playing") return;
  dt = Math.min(dt, .04);
  game.time += dt; game.shake = Math.max(0, game.shake - dt * 20);
  const p = game.player;
  for (const key of ["inv", "dash", "shield", "power"]) p[key] = Math.max(0, p[key] - dt);
  let dx = (input.right ? 1 : 0) - (input.left ? 1 : 0);
  let dy = (input.down ? 1 : 0) - (input.up ? 1 : 0);
  if (input.pointer) {
    dx = input.pointer.x - p.x; dy = input.pointer.y - p.y;
    const length = Math.hypot(dx, dy);
    if (length > 1) { dx /= length; dy /= length; } else { dx = 0; dy = 0; }
  }
  const length = Math.hypot(dx, dy);
  if (length > 1) { dx /= length; dy /= length; }
  const speed = p.inv > .55 && p.dash > 2.5 ? 850 : 340;
  p.x = clamp(p.x + dx * speed * dt, 23, WIDTH - 23);
  p.y = clamp(p.y + dy * speed * dt, 38, HEIGHT - 28);
  if (Math.random() < .8) game.particles.push({ x: p.x + random(-7, 7), y: p.y + 20,
    vx: random(-15, 15), vy: random(80, 170), life: .3, max: .3, color: "#46e4ef", size: random(2, 5) });

  game.fireClock -= dt;
  if (game.fireClock <= 0) {
    game.fireClock = p.power > 0 ? .11 : .22;
    for (const offset of p.power > 0 ? [-10, 0, 10] : [-7, 7]) {
      game.shots.push({ x: p.x + offset, y: p.y - 23, vx: offset * 2, vy: -560 });
    }
    sound("fire");
  }

  const quota = 7 + game.wave * 2;
  if (game.transition > 0) game.transition = Math.max(0, game.transition - dt);
  else if (game.spawned < quota) {
    game.spawnClock -= dt;
    if (game.spawnClock <= 0) {
      enemy(game); game.spawned++; game.spawnClock = Math.max(.36, .9 - game.wave * .12);
    }
  } else if (!game.enemies.length && !game.bossSpawned) {
    enemy(game, true); game.bossSpawned = true; sound("boss");
  }

  for (const e of game.enemies) {
    e.age += dt;
    if (e.type === "boss") {
      e.y = Math.min(88, e.y + 70 * dt); e.x = WIDTH / 2 + Math.sin(e.age * .9) * 285;
    } else {
      e.y += (65 + game.wave * 14) * dt;
      e.x = clamp(e.home + Math.sin(e.age * 2 + e.phase) * (e.type === "raider" ? 95 : 40), 20, WIDTH - 20);
    }
    e.fire -= dt;
    if (e.fire <= 0 && e.y > 0) {
      e.fire = e.type === "boss" ? .8 : random(1.5, 3);
      const angle = Math.atan2(p.y - e.y, p.x - e.x);
      const spread = e.type === "boss" ? [-.55, -.28, 0, .28, .55] : [0];
      for (const spreadAngle of spread) {
        const a = angle + spreadAngle, velocity = 125 + game.wave * 20;
        game.hostile.push({ x: e.x, y: e.y + 10, vx: Math.cos(a) * velocity, vy: Math.sin(a) * velocity });
      }
    }
  }
  for (const shot of game.shots) { shot.x += shot.vx * dt; shot.y += shot.vy * dt; }
  for (const shot of game.hostile) { shot.x += shot.vx * dt; shot.y += shot.vy * dt; }
  for (const shot of game.shots) {
    if (shot.dead) continue;
    const e = game.enemies.find(target => target.hp > 0 && distance(shot, target) < target.radius);
    if (!e) continue;
    shot.dead = true; e.hp--;
    if (e.hp > 0) continue;
    game.score += e.type === "boss" ? 1000 : e.type === "sentinel" ? 180 : 100;
    burst(game, e.x, e.y, e.type === "boss" ? "#ffce67" : "#ff648b", e.type === "boss" ? 65 : 18);
    game.shake = e.type === "boss" ? 8 : 2; sound("hit");
    if (e.type === "boss" || Math.random() < .3) {
      const kind = p.hp < 3 && Math.random() < .35 ? "repair" : Math.random() < .5 ? "shield" : "power";
      game.drops.push({ x: e.x, y: e.y, kind });
    }
    if (e.type === "boss") {
      if (game.wave === 3) { game.status = "won"; sound("win"); }
      else {
        game.wave++; game.spawned = 0; game.bossSpawned = false;
        game.spawnClock = 1; game.transition = 2.4; game.hostile = [];
        sound("boss");
      }
    }
  }
  game.enemies = game.enemies.filter(e => e.hp > 0 && e.y < HEIGHT + 50);
  function damage() {
    if (p.inv > 0) return;
    if (p.shield > 0) { p.shield = 0; p.inv = .6; burst(game, p.x, p.y, "#68e7ff", 22); return; }
    p.hp--; p.inv = 1.7; game.shake = 7; sound("hurt");
    burst(game, p.x, p.y, "#ffbd67", 30);
    if (p.hp <= 0) game.status = "lost";
  }
  for (const shot of game.hostile) {
    if (distance(shot, p) < 15) { shot.dead = true; damage(); }
  }
  for (const e of game.enemies) {
    if (distance(e, p) < e.radius + 11) { damage(); if (e.type !== "boss") e.hp = 0; }
  }
  for (const drop of game.drops) {
    drop.y += 78 * dt;
    if (distance(drop, p) < 27) {
      drop.dead = true;
      if (drop.kind === "repair") p.hp = Math.min(3, p.hp + 1);
      if (drop.kind === "shield") p.shield = 12;
      if (drop.kind === "power") p.power = 12;
      game.score += 50; burst(game, p.x, p.y, "#73ffe4"); sound("pickup");
    }
  }
  game.shots = game.shots.filter(s => !s.dead && s.y > -20);
  game.hostile = game.hostile.filter(s => !s.dead && s.x > -30 && s.x < WIDTH + 30 && s.y > -30 && s.y < HEIGHT + 30);
  game.drops = game.drops.filter(d => !d.dead && d.y < HEIGHT + 25);
  for (const q of game.particles) { q.x += q.vx * dt; q.y += q.vy * dt; q.life -= dt; }
  game.particles = game.particles.filter(q => q.life > 0).slice(-500);
}
