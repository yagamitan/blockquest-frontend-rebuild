import { Link } from "react-router";
import { LocalText } from "../language/LanguageContext";

const groups = [
  ["bitcoin", "Bitcoin", "Mining, payments and network security.", [["bitcoin", "Bitcoin lessons"]]],
  ["ethereum", "Ethereum", "Smart contracts, gas and execution.", [["ethereum", "Ethereum lessons"]]],
  ["web3", "Web3 & NFTs", "Applications, ownership and digital assets.", [["web3", "Web3"], ["nft", "NFTs"]]],
  ["wallets", "Wallets & DeFi", "Keys, safer custody and decentralized finance.", [["wallets", "Wallet safety"], ["defi", "DeFi"]]],
  ["markets", "Markets & Trading", "Supply, valuation, charts and risk.", [["tokenomics", "Tokenomics"], ["trading", "Trading"]]],
  ["nodes", "Networks & Nodes", "Network infrastructure and ecosystem design.", [["networks", "Networks"], ["nodes", "Nodes"]]],
];

export default function SideQuestRoutes({ catalog }) {
  return <section className="route-atlas" aria-labelledby="side-quests-title">
    <header><div><small>BLOCKQUEST · FIELD ROUTES</small>
      <h2 id="side-quests-title"><LocalText>Side Quests</LocalText></h2></div>
      <p><LocalText>Choose a subject to explore its learning route.</LocalText></p></header>
    <div className="route-atlas__grid">{groups.map(([art, title, description, links]) =>
      <article className="route-atlas__card" key={art}>
        <img src={`/images/route-art-${art}.png`} alt="" loading="lazy" />
        <div><h3><LocalText>{title}</LocalText></h3><p><LocalText>{description}</LocalText></p>
          <div className="route-atlas__links">{links.map(([key, label]) => {
            const lesson = catalog.find(item => item.path_key === key) ||
              (key === "wallets" ? catalog.find(item => item.title === "Wallet Safety & Self-Custody") : null);
            return lesson ? <Link key={key} to={`/lessons/${lesson.id}`}><LocalText>{label}</LocalText> →</Link>
              : <span key={key}><LocalText>{label}</LocalText> · <LocalText>Unavailable</LocalText></span>;
          })}</div>
        </div>
      </article>)}</div>
  </section>;
}
