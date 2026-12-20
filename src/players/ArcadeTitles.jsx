import ArcadeGame from "./ArcadeGame";
import { newLedger, updateLedger, nextLedger } from "./ledger-engine";
import { renderLedger } from "./ledger-render";
import { newArena, updateArena, chooseArena } from "./arena-engine";
import { renderArena } from "./arena-render";

const ledger={
  id:"ledger",title:"Ledger Legends",genre:"PLATFORM RPG",
  description:"Cross the sky ruins, collect energy shards and defeat the guardian to open each gate.",
  tagline:"Three stages · Platform action · Guardian battles",
  create:newLedger,update:updateLedger,render:renderLedger,choose:nextLedger,
  hud:g=>({STAGE:g.stage+1,HEALTH:g.player.hp,LIVES:g.lives,SCORE:g.score}),
  touch:[["left","←"],["right","→"],["jump","Jump"],["attack","Strike"],["dash","Dash"]],
  art:{world:"/images/ledger-world.png",hero:"/images/ledger-hero.png"},
  instructions:"Move with A/D or arrow keys. Jump with W, ↑ or Space. Hold J or Z to strike. Press Shift or K to dash. Defeat the guardian and reach the gate. P or Escape pauses."
};
const arena={
  id:"arena",title:"Consensus Arena",genre:"TACTICAL ARCADE",
  description:"Navigate cover, aim energy pulses and survive three rounds against network sentinels.",
  tagline:"Three rounds · Mouse aim · Upgrades · Boss encounter",
  create:newArena,update:updateArena,render:renderArena,choose:chooseArena,
  options:[["speed","Boost speed"],["rate","Faster pulses"],["heal","Restore hull"]],
  hud:g=>({ROUND:g.stage+1,HULL:g.player.hp,SCORE:g.score}),
  touch:[["up","↑"],["left","←"],["down","↓"],["right","→"],["dash","Dash"]],
  art:{world:"/images/arena-world.png",player:"/images/void-patrol-player.png",enemy:"/images/void-patrol-enemy.png"},
  instructions:"Move with WASD or arrows. Point at the arena to aim; pulses fire automatically. Without a pointer, movement aims your craft. Shift, K or Space dashes. Choose an upgrade between rounds. P or Escape pauses."
};
export function LedgerLegends(){return <ArcadeGame config={ledger}/>;}
export function ConsensusArena(){return <ArcadeGame config={arena}/>;}
