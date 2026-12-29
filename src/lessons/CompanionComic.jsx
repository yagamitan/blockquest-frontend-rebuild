import { getStoryDialogue } from "./storyDialogue";
import { mainDialogue } from "./main-dialogue.js";
import { useLanguage } from "../language/language-hooks";
import { companionReplies } from "./companion-dialogues";
import "./chapter-comics.css";

const topics = {
  2: "blocks", 15: "wallets", 16: "bitcoin", 17: "tokenomics", 18: "defi", 19: "defi",
  bitcoin: "bitcoin", ethereum: "ethereum", wallets: "wallets",
  tokenomics: "tokenomics", trading: "trading", networks: "networks", defi: "defi",
};
const responses = { ...companionReplies, blocks: companionReplies.blocks };
const portraits = { "Mr. B": "mr-b", Sean: "sean", Nori: "nori", Wendy: "wendy", Tally: "tally", Mira: "mira", "Bitcoin Guide": "bitcoin", "Ethereum Guide": "ethereum", "Solana Guide": "solana" };
function parse(line) { return line.split("|"); }

function Diagram({ topic, variant }) {
  const chart = ["tokenomics", "trading", "defi"].includes(topic);
  const network = ["networks", "ethereum", "blocks"].includes(topic);
  return <svg className="companion-comic__diagram" viewBox="0 0 480 235" role="img" aria-label="Illustrated lesson clue">
    <defs>
      <pattern id={`dots-${topic}-${variant}`} width="15" height="15" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.2" fill="#6de9d2" opacity=".35"/></pattern>
    </defs>
    <rect width="480" height="235" fill={`url(#dots-${topic}-${variant})`} />
    <g stroke="#74dbc9" strokeWidth="2" fill="#174e62" strokeLinejoin="round">
      {chart ? <>
        <path d="M100 38H380V151H100Z" fill="#173c51" stroke="#e4bd71"/>
        {[65,90,115,140].map(y => <path key={y} d={`M110 ${y}H370`} opacity=".35"/>)}
        <path d={variant ? "M115 128L155 111L195 119L235 75L275 93L315 61L365 49" : "M115 131L155 117L195 94L235 108L275 77L315 88L365 49"} fill="none" stroke="#f4cf78" strokeWidth="5"/>
      </> : network ? <>
        {[120,240,360].map((x,i) => <g key={x} transform={`translate(${x} ${i===1?52:90})`}><path d="M-26 0L0 -14L26 0L0 14Z M-26 0V29L0 43L26 29V0 M0 14V43"/><circle cy="0" r="4" fill="#ffd27c"/></g>)}
        <path d="M145 99L214 66 M267 66L334 99 M145 125L333 125" fill="none" stroke="#e4bd71" strokeDasharray="7 5"/>
      </> : <>
        <rect x="145" y="39" width="190" height="114" rx="13" stroke="#e4bd71" strokeWidth="3"/>
        {topic === "wallets" ? <><path d="M177 73H292V126H177Z M271 87H302V109H271Z" fill="#287b77"/><circle cx="283" cy="98" r="4" fill="#f4cf78"/></> :
          <><circle cx="240" cy="95" r="37" fill="#c08a37" stroke="#ffe29a"/><path d="M240 67L257 95L240 121L223 95Z" fill="#ffe29a"/></>}
      </>}
    </g>
  </svg>;
}

export default function CompanionComic({ path, order, section, variant = 1 }) {
  const { t } = useLanguage();
  const topic = topics[order] || topics[path] || "networks";
  const lines = responses[topic];
  const line = parse(lines[(section + (variant === 0 ? 0 : 1)) % lines.length]);
  const existing = mainDialogue[order]?.[section] || (getStoryDialogue(path, section) && parse(getStoryDialogue(path, section)));
  const dialogue = variant === 0 && existing ? existing : line;
  const speakers = [dialogue[0], dialogue[2]];
  return <div className="companion-comic" aria-label="Illustrated conversation">
    <Diagram topic={topic} variant={variant} />
    <div className="companion-comic__crew" aria-hidden="true">
      {speakers.map((name, i) => <img key={i} src={`/images/crew/portraits/${portraits[name] || "mr-b"}.png`} alt="" />)}
    </div>
    <div className="chapter-panel__speech">
      <p><strong>{dialogue[0]}</strong><span>{t(dialogue[1])}</span></p>
      <p><strong>{dialogue[2]}</strong><span>{t(dialogue[3])}</span></p>
    </div>
  </div>;
}
