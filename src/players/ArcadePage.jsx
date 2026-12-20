import { useLanguage } from "../language/LanguageContext";
import { Link } from "react-router";
import "./arcade-hall.css";

const cabinets=[
  {id:"chainspire-tower",title:"Chainspire Tower",genre:"Roguelite",image:"tower/tower-world.webp",description:"Climb twelve floors through random encounters, events and rewards.",tag:"12 FLOORS · TURN-BASED"},
  {id:"void-patrol",title:"Void Patrol",genre:"Flight action",image:"void-patrol-world.png",
    description:"Pilot an interceptor through three sectors and face their guardians.",tag:"AUTO FIRE · DASH"},
  {id:"ledger-legends",title:"Ledger Legends",genre:"Platform RPG",image:"ledger-world.png",
    description:"Run, jump and strike through sky ruins. Gather shards and open the guardian gates.",tag:"3 STAGES · MELEE"},
  {id:"consensus-arena",title:"Consensus Arena",genre:"Tactical arena",image:"arena-world.png",
    description:"Aim with your pointer, use cover and upgrade between rounds against network sentinels.",tag:"3 ROUNDS · UPGRADES"},
  {id:"vault-expedition",title:"Vault Expedition",genre:"3D first-person",image:"vault-key-art.png",
    description:"Explore three 3D vaults, aim energy pulses at sentinels and find the exit.",tag:"3D · EXPLORATION"}
];
export default function ArcadeHall(){
  const {t}=useLanguage();
  return <section className="bq-hall">
    <div className="bq-hall-heading"><small>BLOCKQUEST · ARCADE DISTRICT</small>
      <h1>Arcade Hall</h1><p>Choose a cabinet, master its controls and beat your personal best.</p></div>
    <div className="bq-hall-grid">{cabinets.map((g,i)=><article className="bq-cabinet" key={g.id}>
      <div className="bq-cabinet-art" style={{backgroundImage:`url("/images/${g.image}")`}}>
        <span>0{i+1} · {t(g.genre)}</span></div>
      <div className="bq-cabinet-copy"><small>{t(g.tag)}</small><h2>{t(g.title)}</h2><p>{t(g.description)}</p>
        <Link to={"/arcade/"+g.id}>{t("Enter game")} →</Link></div>
    </article>)}</div>
    <p className="bq-hall-note">Personal bests are saved on this device. These practice games do not award account coins.</p>
  </section>;
}
