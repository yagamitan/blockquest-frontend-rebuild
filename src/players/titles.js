export const titles = [
  { xp: 0, name: "Block Rookie" },
  { xp: 100, name: "Chain Scout" },
  { xp: 200, name: "Ledger Explorer" },
  { xp: 300, name: "Wallet Ranger" },
  { xp: 500, name: "Hash Navigator" },
  { xp: 750, name: "Protocol Seeker" },
  { xp: 1000, name: "Gas Pathfinder" },
  { xp: 1500, name: "Consensus Keeper" },
  { xp: 2000, name: "Smart Contract Sage" },
  { xp: 3000, name: "Network Warden" },
  { xp: 5000, name: "Chain Architect" },
  { xp: 10000, name: "BlockQuest Legend" },
];

export function getTitle(xp) {
  return [...titles].reverse().find((title) => xp >= title.xp)?.name || titles[0].name;
}
