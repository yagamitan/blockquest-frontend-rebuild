import { RelicMark } from "./RelicMark";
import "./relic-extra.css";
import "./relic-motion.css";
import { useState } from "react";
import "./explorer-platform.css";

const relicKeys=["bronze-frame","teal-frame","gold-badge","star-badge","compass-badge","sapphire-frame","lantern-badge","emerald-badge","celestial-frame","obsidian-frame","aurora-frame","royal-frame","prism-badge","phoenix-badge","oracle-badge","crown-badge","nova-badge","titan-badge"];
const frameColors=["#d09a5c","#4af1cb","#e9b954","#a18af0","#5ac9d3","#74a8ff","#f0a96b","#62dd9b","#c28cfb","#73718b","#62efcf","#f9d56e"];
const portraits = { "mr-b": "0% 0%", sean: "100% 0%", wendy: "0% 100%", nori: "100% 100%" };

export function Avatar({ player, size = "small" }) {
  const key = player?.avatar_key || "mr-b";
  const frame = (Array.isArray(player?.equipped) ? player.equipped : []).find((item) => item.slot === "frame")?.item_key || "";
  const badge = (Array.isArray(player?.equipped) ? player.equipped : []).find((item) => item.slot === "badge")?.item_key;
  const light = frameColors[relicKeys.indexOf(frame)] || "#d4ae69";
  const growth = player?.xp >= 3000 ? 2 : player?.xp >= 1000 ? 1 : 0;
  return <span className={`explorer-avatar explorer-avatar--${size} ${frame} ${frame ? "has-relic-frame" : ""} ${badge ? "has-relic-badge" : ""}`} style={{"--relic-light": light, ...(frame ? {borderColor:light,boxShadow:"0 0 10px "+light} : {})}} aria-label="Explorer avatar" role="img">
    {key === "custom" && player?.avatar_data
      ? <img src={player.avatar_data} alt="" />
      : <span className="explorer-portrait" style={{ backgroundPosition: portraits[key] || portraits["mr-b"] }} />}
    {frame && relicKeys.indexOf(frame)>=9 && <span className="explorer-avatar__frame" style={{backgroundImage:"url(/images/relics/"+relicKeys.indexOf(frame)+".png)"}}/>}
    {frame && <span className="relic-frame-light" aria-hidden="true" />}
    {frame && growth > 0 && <span className="relic-growth-mark" aria-hidden="true">{growth === 2 ? "✦✦✦" : "✦"}</span>}
    {((frame && growth === 2) || (badge && relicKeys.indexOf(badge) >= 12)) && <><span className="relic-mote relic-mote--one" aria-hidden="true"/><span className="relic-mote relic-mote--two" aria-hidden="true"/><span className="relic-mote relic-mote--three" aria-hidden="true"/></>}
    {badge && <span className="explorer-avatar__badge" title={badge.replaceAll("-", " ")}>{relicKeys.indexOf(badge)>=9 ? <img src={"/images/relics/"+relicKeys.indexOf(badge)+".png"} alt=""/> : <RelicMark index={Math.max(0,relicKeys.indexOf(badge))}/>}</span>}
  </span>;
}

export function AvatarPicker({ player, token, onUpdate }) {
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  async function save(key, data = null) {
    setBusy(true);
    setMessage("");
    try {
      const response = await fetch(import.meta.env.VITE_API + "/profile/avatar", {
        method: "PATCH", headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
        body: JSON.stringify({ key, data }),
      });
      if (!response.ok) throw new Error(await response.text());
      onUpdate(await response.json());
      window.dispatchEvent(new Event("blockquest-player-updated"));
      setMessage("Avatar saved.");
    } catch (error) { setMessage(error.message); }
    finally { setBusy(false); }
  }
  async function upload(event) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    if (!["image/png", "image/jpeg", "image/webp"].includes(file.type) || file.size > 5000000) {
      setMessage("Choose a PNG, JPEG or WebP image under 5 MB.");
      return;
    }
    try {
      const bitmap = await createImageBitmap(file);
      const canvas = document.createElement("canvas");
      canvas.width = canvas.height = 256;
      const side = Math.min(bitmap.width, bitmap.height);
      canvas.getContext("2d").drawImage(bitmap, (bitmap.width-side)/2, (bitmap.height-side)/2, side, side, 0, 0, 256, 256);
      bitmap.close();
      await save("custom", canvas.toDataURL("image/jpeg", 0.85));
    } catch { setMessage("Could not read that image."); }
  }
  return <section className="avatar-picker">
    <h3>Explorer Avatar</h3>
    <Avatar player={player} size="large" />
    <div className="avatar-options">{Object.keys(portraits).map((key) =>
      <button key={key} disabled={busy} aria-pressed={player.avatar_key === key} onClick={() => save(key)}>
        <Avatar player={{ avatar_key: key }} size="medium" /> { { "mr-b": "Mr. B", sean: "Sean", wendy: "Wendy", nori: "Nori" }[key] }
      </button>
    )}</div>
    <label className="avatar-upload">Upload your own portrait
      <input type="file" accept="image/png,image/jpeg,image/webp" disabled={busy} onChange={upload} />
    </label>
    {message && <p role="status">{message}</p>}
  </section>;
}
