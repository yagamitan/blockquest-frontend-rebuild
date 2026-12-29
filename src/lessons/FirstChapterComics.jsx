import ComicFrame from "./ComicFrame";

const dialogue = [
  [["Sean", "I paid with my phone. Is that crypto?", "Mr. B", "A payment app can move ordinary bank money too."], ["Sean", "These arcade gems look like coins.", "Mr. B", "The arcade controls its own balance book."]],
  [["Sean", "Who records my bank transfer?", "Mr. B", "The bank maintains its ledger."], ["Nori", "These computers share a record.", "Sean", "They check the updates against the rules?"]],
  [["Sean", "Is the coin the whole blockchain?", "Mr. B", "The asset and the record system have different jobs."], ["Nori", "This private archive links its records.", "Sean", "It does not need a public coin to do that."]],
  [["Mr. B", "Sean, meet Nori, our network scout.", "Nori", "I check the paths before you touch them."], ["Sean", "Can anyone inspect this public record?", "Nori", "Visibility and permission to write are different."]],
  [["Sean", "Is ETH the network's native coin?", "Mr. B", "Yes. It also pays Ethereum execution fees."], ["Sean", "And this token?", "Mr. B", "A contract tracks its rules on an existing network."]],
  [["Sean", "My arcade gems are on a screen too.", "Nori", "A screen alone tells us little about ownership."], ["Mr. B", "Look at the public record here.", "Sean", "The transaction is visible without my private key."]],
  [["Sean", "Can everyone see my name?", "Nori", "Addresses are public, and activity can be linked."], ["Mr. B", "A valid record can still describe a bad deal.", "Sean", "So I should check the deal too."]],
  [["Nori", "Let's review the ledger and token clues.", "Sean", "The ledger records; the token represents an asset."], ["Sean", "We cleared the first quest. Cake?", "Mr. B", "You may celebrate. I shall supervise the cake."]],
];

export default function FirstChapterComics({ scenes, section }) {
  return <aside className="chapter-pair" aria-label="Connected chapter comics">
    {scenes.map((scene, index) => <ComicFrame key={scene.src} src={scene.src} alt={scene.alt}
      dialogue={dialogue[Math.min(section, 7)][index] || ["Mr. B", "Our next stop awaits.", "Sean", "Onward!"]} />)}
  </aside>;
}
