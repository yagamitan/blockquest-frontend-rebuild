import { useLanguage } from "../language/language-hooks";

const jokes = {
  30: [["Sean", "The website says connect!"], ["Wendy", "Connect is only the first step."], ["Sean", "It also wants a signature."], ["Mr. B", "Read it. Even villains use polite fonts."]],
  31: [["Sean", "I made the contract say hello."], ["Mr. B", "A fine start."], ["Sean", "It charged gas for hello."], ["Mr. B", "Computers do not accept applause."]],
  32: [["Sean", "My dragon has a twin!"], ["Nori", "Compare the token IDs."], ["Sean", "Can I sell dragon hats?"], ["Mira", "First show me the license."]],
  33: [["Sean", "My wallet asked a node."], ["Nori", "The node sent a reply."], ["Sean", "Can I ask it for cake?"], ["Mr. B", "Wrong endpoint, hungry explorer."]],
  34: [["Sean", "The dragon fits in a transaction."], ["Bitcoin Guide", "The data carries the inscription."], ["Sean", "What about shipping?"], ["Mr. B", "Block space charges by size."]],
  35: [["Sean", "I heard we can sample blobs."], ["Ethereum Guide", "Data availability sampling."], ["Sean", "So no cake samples?"], ["Mr. B", "Your scientific method needs lunch."]],
  36: [["Sean", "These chains have different rules."], ["Nori", "Now compare account access."], ["Sean", "Can I use one map for all?"], ["Mr. B", "Only if you enjoy getting lost."]],
};

export default function InkStrip({ order }) {
  const { t } = useLanguage();
  if (![30, 32, 34, 36].includes(order)) return null;
  return <aside className="ink-strip" aria-label="Black and white bonus comic">
    <h3>INK INTERLUDE · 4 PANELS</h3>
    <div className="ink-strip__grid">
      {jokes[order].map(([speaker, line], i) => <div key={i} className="ink-strip__panel">
        <img src={`/images/chapter-comics/${order}-${i}-b.jpg`} alt="" loading="lazy" />
        <p><strong>{i + 1} · {speaker}</strong>{t(line)}</p>
      </div>)}
    </div>
  </aside>;
}
