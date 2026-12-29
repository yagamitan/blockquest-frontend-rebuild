import { LocalText } from "../language/LanguageContext";
import StudioPortrait from "./StudioPortrait";
import { Link } from "react-router";
import "./about.css";
import { worldResidents } from "./world-residents";

const departments = [
  {
    title: "Principal's Office",
    description: "The people behind the academy's direction.",
    members: [
      { name: "Mira", role: "Principal's Secretary · Market Mentor", art: "crew", position: "left",
        bio: "Organized and quick with a chart, Mira assists the principal and helps learners make sense of market data." }
    ]
  },
  {
    title: "Story & Learning",
    description: "The faces of the main quest.",
    members: [
      { name: "Mr. B", role: "Lead Mascot · Blockchain Guide", art: "core", position: "top-left",
        bio: "A mischievous RPG mage and the face of BlockQuest. His lantern and sharp wit guide each lesson." },
      { name: "Sean", role: "Co-Lead · Explorer", art: "core", position: "top-right",
        bio: "An energetic beginner whose questions bring the learner into the story." }
    ]
  },
  {
    title: "Security & Networks",
    description: "Guides for safer wallets and connected systems.",
    members: [
      { name: "Wendy", role: "Wallet & Safety Specialist", art: "core", position: "bottom-left",
        bio: "An observant specialist who explains wallet security, permissions and suspicious requests." },
      { name: "Nori", role: "Network Scout", art: "nori",
        bio: "A quick-witted fox who follows network activity and compares the clues." },
      { name: "Ava", role: "Mountain Guide", art: "network", position: "right",
        bio: "A steady guide who helps explorers navigate learning routes and blockchain foundations." },
      { name: "Bitcoin Guide", role: "Bitcoin Companion", art: "bitcoin",
        bio: "A friendly coin-shaped guide to mining, confirmations and Bitcoin supply." },
      { name: "Ethereum Guide", role: "Ethereum Companion", art: "ethereum",
        bio: "A specialist companion for ETH, smart contracts and gas fees." },
      { name: "Solana Guide", role: "Solana Network Courier", art: "solana",
        bio: "An agile courier who introduces Solana transactions, network design and ecosystem applications." }
    ]
  },
  {
    title: "Markets, DeFi & Risk",
    description: "Specialists for trading concepts and financial risk.",
    members: [
      { name: "Sol", role: "Spot Trading Scout", art: "network", position: "left",
        bio: "An energetic scout who explains order books, market orders and limit orders." },
      { name: "Puddle", role: "DeFi Helper", art: "defi", position: "left",
        bio: "A playful guide to decentralized exchanges, liquidity pools, swaps and slippage." },
      { name: "Tally", role: "Risk Guide", art: "defi", position: "right",
        bio: "A careful guide who puts risk first when exploring leverage, derivatives and liquidation." }
    ]
  }
];

function CharacterCard({ member }) {
  return <article className="team-card">
    {member.image ? <img className="team-art" src={member.image} alt="" loading="lazy" />
      : <StudioPortrait name={member.name} className="team-art" />}
    <div className="team-card-copy">
      <small><LocalText>{member.role}</LocalText></small>
      <h3><LocalText>{member.name}</LocalText></h3>
      <p><LocalText>{member.bio}</LocalText></p>
    </div>
  </article>;
}
export default function AboutPage() {
  return <section className="feature-page about-page">
    <header className="about-heading">
      <p className="feature-kicker"><LocalText>BLOCKQUEST · TEAM DIRECTORY</LocalText></p>
      <h1><LocalText>Meet the Academy</LocalText></h1>
      <p><LocalText>Meet the people and story companions behind the BlockQuest learning adventure.</LocalText></p>
    </header>
    <section className="about-founder">
      <StudioPortrait name="JianZhuo Tan" className="founder-portrait" />
      <div className="founder-bio">
        <p className="feature-kicker"><LocalText>ACADEMY LEADERSHIP</LocalText></p>
        <h2><LocalText>JianZhuo Tan</LocalText></h2>
        <p>Founder &amp; Academy Director</p>
        <p><LocalText>Jianzhuo Tan has been involved in blockchain and cryptocurrency for nearly a decade as an investor and industry participant. His experience includes blockchain-related venture capital (VC) activities, and he has been in contact with teams from various blockchain and crypto projects.</LocalText></p>
        <p><LocalText>He founded BlockQuest to make blockchain education more engaging through storytelling, interactive lessons, and RPG-inspired learning.</LocalText></p>
      </div>
    </section>
    {departments.map(department => <section className="team-department" key={department.title}>
      <header><h2><LocalText>{department.title}</LocalText></h2><p><LocalText>{department.description}</LocalText></p></header>
      <div className="about-cast">
        {department.members.map(member => <CharacterCard key={member.name} member={member} />)}
      </div>
    </section>)}
    <section className="team-department">
      <header><h2><LocalText>World Residents</LocalText></h2>
        <p><LocalText>Characters who appear in the world hall and story quests.</LocalText></p></header>
      <div className="about-cast">
        {worldResidents.filter(resident => ["Captain Mira", "Rook", "Archivist Vale"].includes(resident.name))
          .map(resident => <CharacterCard key={resident.name} member={{...resident, image: resident.art, bio: resident.bio}} />)}
      </div>
      <p><Link to="/world"><LocalText>Visit the World Hall →</LocalText></Link></p>
    </section>
    <p className="team-disclaimer"><LocalText>Story companions are fictional learning guides. More characters may join as the story grows.</LocalText></p>
    <p><Link to="/contact"><LocalText>Contact the team →</LocalText></Link></p>
  </section>;
}