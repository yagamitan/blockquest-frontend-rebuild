export const regions = [
  {
    name: "Golden Passage", art: "/images/quest-golden-pass.png",
    route: "M210 246 C300 250 390 246 480 239 S560 225 605 211 Q670 198 700 173 T750 150",
    sites: [
      { x: 210, y: 246, name: "Genesis Harbor", kind: "beacon", decor: "lanterns", offset: -78, effect: "The harbor beacon awakens and lights the passage." },
      { x: 750, y: 150, name: "Ledger Crossing", kind: "gate", decor: "blossom", offset: 75, effect: "The crossing opens and a second gate shines across the valley." },
    ],
  },
  {
    name: "Sapphire Citadel", art: "/images/quest-city.png",
    route: "M270 226 C400 230 435 252 545 244 S640 225 730 226",
    sites: [
      { x: 270, y: 226, name: "Custody Gate", kind: "vault", decor: "crystals", offset: -78, effect: "The vault seals activate and the gate gains its protective glow." },
      { x: 730, y: 226, name: "Consensus Spire", kind: "spire", decor: "lanterns", offset: 78, effect: "The spire lights up and energy travels along the citadel bridge." },
    ],
  },
  {
    name: "Astral Observatory", art: "/images/quest-observatory.png",
    route: "M360 270 Q430 238 500 233 Q580 245 660 263",
    sites: [
      { x: 500, y: 233, name: "Supply Observatory", kind: "observatory", decor: "portal", offset: 82, effect: "The observatory opens and its star rings begin to turn." },
      { x: 660, y: 263, name: "Astral Crossing", kind: "gate", decor: "crystals", offset: 75, effect: "The crossing opens and lights the route beyond the observatory." },
    ],
  },
  {
    name: "Prism Bridge", art: "/images/quest-valley.png",
    route: "M285 252 C360 268 420 280 500 270 S630 235 710 249",
    sites: [
      { x: 285, y: 252, name: "Contract Forge", kind: "vault", decor: "crystals", offset: -78, effect: "The forge activates and sends light along the bridge." },
      { x: 710, y: 249, name: "Collectible Vault", kind: "gate", decor: "portal", offset: 78, effect: "The vault opens and its crystal seals begin to glow." },
    ],
  },
  {
    name: "Network Nexus", art: "/images/quest-network-nexus.png",
    route: "M220 240 C290 242 360 270 470 248 S620 216 725 230",
    sites: [
      { x: 220, y: 240, name: "Node Gateway", kind: "beacon", decor: "lanterns", offset: -78, effect: "The gateway lights up and network signals travel across the bridge." },
      { x: 725, y: 230, name: "Relay Platform", kind: "spire", decor: "portal", offset: 78, effect: "The relay platform awakens and connects the floating islands." },
    ],
  },
  {
    name: "Upgrade Horizon", art: "/images/quest-upgrade-horizon.png",
    route: "M237 250 C350 252 405 285 500 280 S625 246 732 250",
    sites: [
      { x: 237, y: 250, name: "Protocol Clockwork", kind: "spire", decor: "lanterns", offset: -78, effect: "The clockwork starts and the upgraded route glows." },
      { x: 732, y: 250, name: "Architecture Gate", kind: "gate", decor: "portal", offset: 78, effect: "The gate opens onto the next frontier." },
    ],
  },];

export function getRegionName(page) { return regions[Math.min(page, regions.length - 1)].name; }

