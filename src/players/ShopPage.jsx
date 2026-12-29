import GearMarket from "./GearMarket";
import { LocalText } from "../language/LanguageContext";
import { Avatar } from "./Avatar";
import "./relic-extra.css";
import { useEffect, useState } from "react";
import { Link } from "react-router";
import { useAuth } from "../auth/auth-context";
import "./relic-shop.css";

const API = import.meta.env.VITE_API;

export default function ShopPage() {
  const { token } = useAuth();
  const [shop, setShop] = useState(null);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [filter, setFilter] = useState("all");
  const [preview, setPreview] = useState(null);
  const [previewXp, setPreviewXp] = useState(0);

  useEffect(() => {
    setShop(null);
    setMessage("");
    if (!token) return;
    const controller = new AbortController();
    fetch(API + "/shop", { headers: { Authorization: "Bearer " + token }, signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error("Could not load the shop. Please log in again.");
        return response.json();
      }).then(setShop).catch((error) => {
        if (error.name !== "AbortError") setMessage(error.message);
      });
    return () => controller.abort();
  }, [token]);

  async function act(key, action) {
    setBusy(true);
    setMessage("");
    try {
      const response = await fetch(API + "/shop/" + key + "/" + action, {
        method: "POST", headers: { Authorization: "Bearer " + token },
      });
      if (!response.ok) throw new Error(await response.text());
      setShop(await response.json());
      window.dispatchEvent(new Event("blockquest-player-updated"));
      setMessage(action === "buy" ? "Relic purchased! Equip it from your collection." : "Relic equipped!");
    } catch (error) { setMessage(error.message); }
    finally { setBusy(false); }
  }

  return (
    <section className="feature-page relic-shop">
      <p className="feature-kicker"><LocalText>BLOCKQUEST · RELIC MARKET</LocalText></p>
      <h1><LocalText>Explorer Relic Shop</LocalText></h1>
      <p><LocalText>Earn XP for your rank and coins for your collection. Each completed chapter awards 100 coins once.</LocalText></p>
      {!token ? <p><Link to="/login"><LocalText>Log in</LocalText></Link> to visit the shop.</p> : <>
        {message && <p role="status">{message}</p>}
        {!shop ? <p>{message ? "Shop unavailable." : "Loading shop..."}</p> : <>
          <div className="relic-wallet">
            <span className="relic-coin" aria-hidden="true">✦</span>
            <div><small><LocalText>Coin purse</LocalText></small><strong>{shop.admin ? "Admin · free access" : shop.balance + " coins"}</strong></div>
          </div>
          {preview && <div className="relic-evolution">
            <Avatar player={{avatar_key:"mr-b", xp:previewXp, equipped:[{slot:preview.slot,item_key:preview.key}]}} size="large"/>
            <div><strong>{preview.name}</strong><small><LocalText>Relic evolution preview · sample avatar</LocalText></small></div>
            <select aria-label="Preview growth stage" value={previewXp} onChange={event => setPreviewXp(Number(event.target.value))}>
              <option value={0}><LocalText>Base · 0 XP</LocalText></option><option value={1000}><LocalText>Awakened · 1,000 XP</LocalText></option><option value={3000}><LocalText>Ascended · 3,000 XP</LocalText></option>
            </select>
            <button onClick={() => setPreview(null)}>Close preview</button>
          </div>}
          <div className="relic-filters" aria-label="Filter relics">
            {["all", "frame", "badge", "owned"].map((value) =>
              <button key={value} aria-pressed={filter === value} onClick={() => setFilter(value)}>
                {{ all: "All relics", frame: "Frames", badge: "Badges", owned: "My collection" }[value]}
              </button>
            )}
          </div>
          <div className="relic-grid">
            {shop.items.filter((item) => filter === "all" || item.slot === filter ||
              (filter === "owned" && shop.owned.some((entry) => entry.item_key === item.key))).map((item) => {
              const owned = shop.owned.find((entry) => entry.item_key === item.key);
              return <article className={"relic-card relic-card--" + item.rarity.toLowerCase()} key={item.key}>
                {item.art < 9 ? <div className="relic-art" role="img" aria-label={item.name + " illustration"} style={{backgroundPosition: (item.art % 3)*50+"% "+Math.floor(item.art/3)*50+"%"}} /> : <div className="relic-art relic-art--mark"><img src={"/images/relics/"+item.art+".png"} alt={item.name}/></div>}
                <div className="relic-card__body">
                  <p className="feature-kicker">{item.rarity} · {item.slot}</p>
                  <h2>{item.name}</h2><p>{item.description}</p>
                  <div className="relic-preview"><Avatar player={{avatar_key:"mr-b",equipped:[{slot:item.slot,item_key:item.key}]}} size="medium"/> <LocalText>Profile preview</LocalText></div>
                  <button type="button" onClick={() => {setPreview(item); setPreviewXp(0);}}>Preview evolution</button>
                  <button disabled={busy || owned?.equipped || (!shop.admin && !owned && shop.balance < item.cost)}
                    onClick={() => act(item.key, owned ? "equip" : "buy")}>
                    {owned ? owned.equipped ? "Equipped" : "Equip relic" : shop.admin ? "Unlock · Admin" : `Buy · ${item.cost} coins`}
                  </button>
                </div>
              </article>;
            })}
          </div>
          {filter === "owned" && !shop.owned.length && <p><LocalText>Your collection is empty. Explore the relics above.</LocalText></p>}
        </>}
      </>}
      {token && <p><Link to="/world?tab=wardrobe"><LocalText>Manage your equipment vault →</LocalText></Link></p>}
      <GearMarket token={token} />
      <Link to="/"><LocalText>← Back to Main Quest</LocalText></Link>
    </section>
  );
}
