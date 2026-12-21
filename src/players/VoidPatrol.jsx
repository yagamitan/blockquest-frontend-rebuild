import { accountStorage } from "./accountStorage";
import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { WIDTH, HEIGHT, newPatrol, updatePatrol, dashPatrol } from "./void-patrol-engine";
import { renderPatrol } from "./void-patrol-render";
import "./void-patrol.css";

function bestScore() {
  try { return Number(accountStorage.getItem("blockquest-void-best")) || 0; } catch { return 0; }
}
function snapshot(game) {
  return { status: game.status, score: game.score, wave: game.wave, hp: game.player.hp,
    dash: game.player.dash, shield: game.player.shield, power: game.player.power };
}
export default function VoidPatrol() {
  const canvas = useRef(null), game = useRef(null), input = useRef({}), audio = useRef(null);
  const soundOn = useRef(false), lastFire = useRef(0);
  const [best, setBest] = useState(bestScore);
  const [sound, setSound] = useState(false);
  const [hud, setHud] = useState({ status: "idle", score: 0, wave: 1, hp: 3, dash: 0, shield: 0, power: 0 });
  if (!game.current) { game.current = newPatrol(); game.current.status = "idle"; }

  const beep = useCallback((kind) => {
    if (!soundOn.current) return;
    const ctx = audio.current;
    if (!ctx || ctx.state !== "running") return;
    if (kind === "fire" && ctx.currentTime - lastFire.current < .15) return;
    if (kind === "fire") lastFire.current = ctx.currentTime;
    const frequencies = { fire: 540, hit: 210, hurt: 95, pickup: 750, boss: 130, win: 880, dash: 420 };
    const oscillator = ctx.createOscillator(), gain = ctx.createGain(), now = ctx.currentTime;
    oscillator.type = kind === "fire" ? "sine" : "triangle";
    oscillator.frequency.setValueAtTime(frequencies[kind] || 300, now);
    oscillator.frequency.exponentialRampToValueAtTime(Math.max(55, (frequencies[kind] || 300) * .65), now + .09);
    gain.gain.setValueAtTime(.035, now); gain.gain.exponentialRampToValueAtTime(.001, now + .1);
    oscillator.connect(gain); gain.connect(ctx.destination); oscillator.start(now); oscillator.stop(now + .11);
  }, []);
  function start() {
    game.current = newPatrol(); input.current = {};
    setHud(snapshot(game.current));
    canvas.current?.focus();
  }
  function pause() {
    const current = game.current;
    if (current.status === "playing") { current.status = "paused"; input.current = {}; }
    else if (current.status === "paused") { current.status = "playing"; canvas.current?.focus(); }
    setHud(snapshot(current));
  }
  function dash() {
    if (dashPatrol(game.current)) { beep("dash"); setHud(snapshot(game.current)); canvas.current?.focus(); }
  }
  async function toggleSound() {
    const enabled = !soundOn.current;
    if (enabled) {
      try {
        const Audio = window.AudioContext || window.webkitAudioContext;
        if (!Audio) return;
        if (!audio.current) audio.current = new Audio();
        await audio.current.resume();
      } catch { return; }
    }
    soundOn.current = enabled; setSound(enabled);
  }
  useEffect(() => {
    const context = canvas.current.getContext("2d");
    let frame, previous = 0, lastHud = 0, saved = false, renderedStatus = "";
    const artwork = new Image();
    artwork.onload = () => { renderedStatus = ""; };
    artwork.src = "/images/void-patrol-world.png";
    const sprites = {};
    const images = ["player", "enemy"].map(name => {
      const image = new Image();
      image.onload = () => {
        const sprite = document.createElement("canvas");
        sprite.width=160; sprite.height=150;
        sprite.getContext("2d").drawImage(image,0,0,160,150);
        sprites[name]=sprite; renderedStatus="";
      };
      image.src = "/images/void-patrol-" + name + ".png";
      return image;
    });
    function draw(now) {
      const dt = previous ? Math.min((now - previous) / 1000, .04) : 0;
      previous = now;
      const current = game.current;
      if (current.status === "playing") updatePatrol(current, dt, input.current, beep);
      if (current.status === "playing" || renderedStatus !== current.status) {
        renderPatrol(context, current, artwork, sprites); renderedStatus = current.status;
      }
      if (current.status === "playing") saved = false;
      if ((current.status === "won" || current.status === "lost") && !saved) {
        saved = true;
        const high = Math.max(bestScore(), current.score);
        try { accountStorage.setItem("blockquest-void-best", String(high)); } catch { /* storage unavailable */ }
        setBest(high); setHud(snapshot(current));
      }
      if (current.status === "playing" && now - lastHud > 120) { setHud(snapshot(current)); lastHud = now; }
      frame = requestAnimationFrame(draw);
    }
    function key(event, down) {
      const target = event.target;
      if (target instanceof HTMLElement && target !== canvas.current &&
          target.closest("input,textarea,select,button,a")) return;
      if (game.current.status !== "playing" && game.current.status !== "paused") return;
      const keys = { ArrowLeft:"left", a:"left", ArrowRight:"right", d:"right",
        ArrowUp:"up", w:"up", ArrowDown:"down", s:"down" };
      const action = keys[event.key] || keys[event.key.toLowerCase()];
      if (action) { event.preventDefault(); input.current.pointer = null; input.current[action] = down; }
      if (down && !event.repeat && event.code === "Space") {
        event.preventDefault();
        if (dashPatrol(game.current)) { beep("dash"); setHud(snapshot(game.current)); }
      }
      if (down && !event.repeat && event.key.toLowerCase() === "p") {
        event.preventDefault();
        game.current.status = game.current.status === "playing" ? "paused" : "playing";
        input.current = {}; setHud(snapshot(game.current));
      }
    }
    const down = event => key(event, true), up = event => key(event, false);
    function blur() {
      input.current = {};
      if (game.current.status === "playing") { game.current.status = "paused"; setHud(snapshot(game.current)); }
    }
    window.addEventListener("keydown", down); window.addEventListener("keyup", up);
    window.addEventListener("blur", blur);
    frame = requestAnimationFrame(draw);
    return () => {
      artwork.onload = null;
      images.forEach(image => { image.onload = null; });
      cancelAnimationFrame(frame); window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up); window.removeEventListener("blur", blur);
    };
  }, [beep]);
  useEffect(() => () => { audio.current?.close(); }, []);
  function point(event) {
    if (game.current.status !== "playing") return;
    const rect = canvas.current.getBoundingClientRect();
    input.current.pointer = { x: (event.clientX - rect.left) * WIDTH / rect.width,
      y: (event.clientY - rect.top) * HEIGHT / rect.height };
  }
  return <section className="void-page">
    <Link className="void-back" to="/arcade">← Arcade Hall</Link>
    <header><p className="feature-kicker">BLOCKQUEST · ACTION ARCADE</p><h1>Void Patrol</h1>
      <p>Pilot your interceptor through three network sectors. Collect upgrades and defeat the sector guardians.</p></header>
    <div className="void-machine">
      <div className="void-hud" aria-live="off">
        <span>SECTOR <b>{hud.wave}/3</b></span><span>HULL <b>{"◆".repeat(hud.hp)}{"◇".repeat(3-hud.hp)}</b></span>
        <span>SCORE <b>{hud.score.toLocaleString()}</b></span><span>BEST <b>{best.toLocaleString()}</b></span>
      </div>
      <div className="void-screen">
        <canvas ref={canvas} width={WIDTH} height={HEIGHT} tabIndex={0} aria-label="Void Patrol game area"
          onPointerDown={event => { event.currentTarget.setPointerCapture(event.pointerId); point(event); }}
          onPointerMove={event => { if (event.currentTarget.hasPointerCapture(event.pointerId)) point(event); }}
          onPointerUp={() => { input.current.pointer = null; }}
          onPointerCancel={() => { input.current.pointer = null; }} />
        {hud.status !== "playing" && <div className="void-overlay">
          <small>{hud.status === "idle" ? "INSERT PILOT" : hud.status === "paused" ? "FLIGHT HOLD" : "MISSION REPORT"}</small>
          <strong>{hud.status === "idle" ? "Void Patrol" : hud.status === "paused" ? "Paused" : hud.status === "won" ? "Sector cleared!" : "Ship disabled"}</strong>
          {(hud.status === "won" || hud.status === "lost") && <span>Final score {hud.score.toLocaleString()}</span>}
          <button onClick={hud.status === "paused" ? pause : start}>
            {hud.status === "idle" ? "Launch patrol" : hud.status === "paused" ? "Resume" : "Play again"}</button>
        </div>}
      </div>
      <div className="void-controls">
        <button onClick={dash} disabled={hud.status !== "playing" || hud.dash > 0}>Dash {hud.dash > 0 ? hud.dash.toFixed(1) + "s" : "ready"}</button>
        <button onClick={pause} disabled={!["playing","paused"].includes(hud.status)}>{hud.status === "paused" ? "Resume" : "Pause"}</button>
        <button onClick={toggleSound} aria-pressed={sound}>Sound {sound ? "on" : "off"}</button>
        <span>{hud.shield > 0 ? "Shield " + Math.ceil(hud.shield) + "s" : ""} {hud.power > 0 ? " · Power " + Math.ceil(hud.power) + "s" : ""}</span>
      </div>
    </div>
    <div className="void-guide"><h2>Pilot briefing</h2>
      <p>Move with WASD or arrow keys. Hold and drag on the game screen with a mouse or touch to steer. Your ship fires automatically.</p>
      <p>Press Space to dash through danger, or use the Dash button. Press P to pause. Collect S for shields, P for stronger fire and + for hull repair.</p>
      <small>Practice arcade · Best score is saved on this device.</small>
    </div>
  </section>;
}
