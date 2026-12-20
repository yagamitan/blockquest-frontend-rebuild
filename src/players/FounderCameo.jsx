import StudioPortrait from "./StudioPortrait";
import "./founder-cameo.css";

const lessonNotes = {
  bitcoin: "A price chart is only one clue. Check how the network works before drawing conclusions.",
  ethereum: "A smart contract follows its code. Read what it can actually do before trusting its name.",
  wallets: "Never share your recovery phrase. Anyone with it may control your funds.",
  tokenomics: "A low unit price tells you very little. Check supply and market capitalization together.",
  trading: "Decide how much risk you can afford before looking for an entry point.",
  networks: "Check the network before sending. A familiar address alone does not guarantee compatibility."
};

export default function FounderCameo({ path, challenge = false }) {
  const note = challenge
    ? "Read the scenario twice. The obvious answer sometimes has a very good disguise."
    : lessonNotes[path];
  if (!note) return null;
  return <aside className="founder-cameo" aria-label="Founder cameo">
    <StudioPortrait name="JianZhuo Tan" className="founder-cameo-portrait" />
    <div>
      <small>FOUNDER CAMEO · JIANZHUO TAN</small>
      <p>{note}</p>
    </div>
  </aside>;
}