import "./studio-portrait.css";

const portraits = {
  "Mr. B": "mr-b",
  Sean: "sean",
  Wendy: "wendy",
  Nori: "nori",
  Mira: "mira",
  Sol: "sol",
  Ava: "ava",
  Puddle: "puddle",
  Tally: "tally",
  "Bitcoin Guide": "bitcoin",
  "Ethereum Guide": "ethereum",
  "Solana Guide": "solana"
};

export default function StudioPortrait({ name, className = "" }) {
  if (name === "JianZhuo Tan") {
    return <span className={`studio-portrait studio-portrait--founder ${className}`} aria-hidden="true" />;
  }
  const portrait = portraits[name] || portraits["Mr. B"];
  return <span className={`studio-portrait ${className}`} aria-hidden="true">
    <img src={`/images/crew/portraits/${portrait}.png`} alt="" />
  </span>;
}