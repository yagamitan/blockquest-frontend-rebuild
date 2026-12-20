export const cards={
  slash:{name:"Flux Blade",cost:1,kind:"attack",text:"Deal 6 damage.",art:0},
  shield:{name:"Consensus Ward",cost:1,kind:"guard",text:"Gain 6 block this turn.",art:1},
  burst:{name:"Crystal Burst",cost:2,kind:"attack",text:"Deal 13 damage.",art:2},
  heal:{name:"Recovery Bloom",cost:1,kind:"heal",text:"Restore 5 health.",art:3},
  draw:{name:"Time Slip",cost:1,kind:"draw",text:"Draw 2 cards.",art:4},
  meteor:{name:"Meteor Protocol",cost:3,kind:"attack",text:"Deal 22 damage.",art:5}
};
export const chapters=[
  {name:"The Harbor Signal",place:"Genesis Harbor",story:"A signal appears in an abandoned ledger. Mr. B wants to investigate before Sean presses every glowing button.",enemy:"Signal Sentinel",hp:26,art:0},
  {name:"The Broken Record",place:"Forked Archive",story:"Two conflicting records have reached the archive. Wendy needs a defender while she traces the fork.",enemy:"Fork Wraith",hp:38,art:2},
  {name:"The Final Consensus",place:"Validator Citadel",story:"The citadel has stopped validating blocks. Restore consensus and discover who sent the signal.",enemy:"Consensus Engine",hp:52,art:5}
];
export const sides=[
  {name:"Nori’s Missing Toolkit",place:"Relic Forge",story:"Nori’s toolkit vanished near the forge. Recover it to earn a new spell.",enemy:"Scrap Familiar",hp:30,art:1,reward:"meteor"},
  {name:"Sean’s Delivery",place:"Explorer Square",story:"Sean promised to deliver a parcel. Naturally, he forgot the parcel at the harbor.",enemy:"Parcel Mimic",hp:24,art:3,reward:"heal"}
];
export const fresh=()=>({chapter:0,sideDone:[],deck:["slash","slash","slash","shield","shield","heal","draw"],health:45,coins:0,battle:null,log:""});
export function shuffle(items) {
  const a=[...items];
  for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}
  return a;
}
function take(b,n) {
  for(let i=0;i<n;i++){
    if(!b.draw.length && b.discard.length){b.draw=shuffle(b.discard);b.discard=[];}
    if(b.draw.length)b.hand.push(b.draw.shift());
  }
}
export function start(state,type,index) {
  const mission=(type==="main"?chapters:sides)[index];
  const b={type,index,hp:mission.hp,max:mission.hp,energy:3,block:0,turn:1,hand:[],draw:shuffle(state.deck),discard:[],log:"The encounter begins."};
  take(b,5);
  return {...state,battle:b};
}
function clone(state){return {...state,battle:{...state.battle,hand:[...state.battle.hand],draw:[...state.battle.draw],discard:[...state.battle.discard]}};}
export function play(state,index) {
  const s=clone(state),b=s.battle,key=b.hand[index],c=cards[key];
  if(!c||b.energy<c.cost)return state;
  b.energy-=c.cost;b.hand.splice(index,1);b.discard.push(key);
  if(c.kind==="attack")b.hp-=({slash:6,burst:13,meteor:22})[key];
  if(c.kind==="guard")b.block+=6;
  if(c.kind==="heal")s.health=Math.min(45,s.health+5);
  if(c.kind==="draw")take(b,2);
  b.log=c.name+" played.";
  if(b.hp<=0){
    s.coins+=10;
    if(b.type==="main")s.chapter=Math.max(s.chapter,b.index+1);
    else {s.sideDone=[...new Set([...s.sideDone,b.index])];s.deck=[...s.deck,sides[b.index].reward];}
    b.result="won";
  }
  return s;
}
export function intent(b){return 5+(b.turn%3)*2+(b.type==="main"?b.index:0);}
export function endTurn(state) {
  const s=clone(state),b=s.battle,damage=Math.max(0,intent(b)-b.block);
  s.health=Math.max(0,s.health-damage);b.log="Enemy dealt "+damage+" damage.";
  if(!s.health){b.result="lost";return s;}
  b.discard.push(...b.hand);b.hand=[];b.block=0;b.energy=3;b.turn++;take(b,5);
  return s;
}
