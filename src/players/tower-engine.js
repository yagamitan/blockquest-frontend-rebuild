export const FLOORS=12;
export const skills=[
 {id:"flare",name:"Crystal Flare",desc:"Deal 12 damage.",cost:2,damage:12},
 {id:"aegis",name:"Ledger Aegis",desc:"Gain 10 block.",cost:1,block:10},
 {id:"venom",name:"Fork Venom",desc:"Apply 4 poison.",cost:1,poison:4},
 {id:"leech",name:"Vital Hash",desc:"Deal 5 damage and heal 3.",cost:2,damage:5,heal:3},
 {id:"surge",name:"Mana Circuit",desc:"Recover 2 mana and gain 3 block.",cost:0,mana:2,block:3},
 {id:"cleave",name:"Consensus Cleave",desc:"Deal 13 damage.",cost:3,damage:13},
 {id:"pulse",name:"Merkle Pulse",desc:"Deal 6 damage and gain 4 block.",cost:2,damage:6,block:4},
 {id:"toxin",name:"Toxic Protocol",desc:"Deal 3 damage and apply 3 poison.",cost:2,damage:3,poison:3},
 {id:"renew",name:"Recovery Node",desc:"Heal 7 health.",cost:2,heal:7}
];
export const relics=[
 {id:"blade",name:"Ember Relic",desc:"All attacks deal 2 extra damage.",effect:"attack"},
 {id:"heart",name:"Genesis Heart",desc:"Gain 12 maximum health and heal 12.",effect:"health"},
 {id:"shield",name:"Harbor Seal",desc:"Start each battle with 5 block.",effect:"shield"},
 {id:"coin",name:"Golden Validator",desc:"Earn 10 extra gold after combat.",effect:"gold"},
 {id:"mana",name:"Azure Battery",desc:"Start each turn with 1 extra mana.",effect:"mana"},
 {id:"flask",name:"Alchemist Lens",desc:"Potions heal 5 extra health.",effect:"flask"}
];
export const events=[
 {id:"echo",name:"Echo Terminal",desc:"A terminal offers a shortcut through unstable blocks.",choices:[
  {label:"Risk the shortcut",effect:"risk"},{label:"Take the safe route",effect:"safe"}]},
 {id:"cache",name:"Forgotten Cache",desc:"A tiny mimic is guarding a pile of coins.",choices:[
  {label:"Offer it a snack",effect:"snack"},{label:"Take the coins",effect:"risk"}]},
 {id:"spring",name:"Memory Spring",desc:"A luminous spring restores damaged explorer cores.",choices:[
  {label:"Drink from the spring",effect:"heal"},{label:"Bottle the water",effect:"potion"}]},
 {id:"oracle",name:"Oracle Signal",desc:"A strange signal promises a useful upgrade for a price.",choices:[
  {label:"Pay 12 gold for power",effect:"power"},{label:"Ignore the signal",effect:"safe"}]}
];
const foes=[
 {name:"Crystal Slime",art:0,hp:22,attack:5},
 {name:"Ledger Drone",art:1,hp:25,attack:6},
 {name:"Fork Knight",art:2,hp:28,attack:7}
];
const boss={name:"Tower Guardian",art:5,hp:42,attack:8};
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
function random(s){s.seed=(Math.imul(s.seed,1664525)+1013904223)>>>0;return s.seed/4294967296;}
function pick(s,items){return items[Math.floor(random(s)*items.length)];}
function shuffled(s,items){const a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(random(s)*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function log(s,key,value){s.log=[{key,value},...s.log].slice(0,6);}
function roomOptions(s){
 if(s.floor%4===0)return ["boss"];
 const pool=["combat","combat","event","loot","rest","shop","elite"];
 const first=pick(s,pool);let second=pick(s,pool.filter(x=>x!==first));
 return [first,second];
}
function rewards(s){
 const available=[
  ...skills.filter(x=>s.skills.length<4&&!s.skills.includes(x.id)).map(x=>({type:"skill",id:x.id})),
  ...relics.filter(x=>!s.relics.includes(x.id)).map(x=>({type:"relic",id:x.id})),
  {type:"potion"},{type:"gold"}
 ];
 return shuffled(s,available).slice(0,3);
}
function finishRoom(s){
 if(s.floor>=FLOORS){s.phase="won";log(s,"Tower cleared");return;}
 s.floor++;s.phase="route";s.room=null;s.enemy=null;s.options=roomOptions(s);s.offers=[];s.event=null;
}
function reward(s){
 s.phase="reward";s.offers=rewards(s);s.enemy=null;
}
function grant(s,item){
 if(item.type==="skill"){
  if(s.skills.length>=4){log(s,"Skill slots full");return false;}
  if(s.skills.includes(item.id))return false;
  s.skills.push(item.id);
 }else if(item.type==="relic"){
  if(s.relics.includes(item.id))return false;
  s.relics.push(item.id);
  if(item.id==="heart"){s.maxHp+=12;s.hp+=12;}
 }else if(item.type==="potion")s.potions++;
 else if(item.type==="gold")s.gold+=15;
 else return false;
 return true;
}
export function createTower(seed){
 const s={version:1,seed:seed>>>0,floor:1,phase:"route",hp:70,maxHp:70,gold:20,potions:3,
  attack:8,skills:["flare","aegis"],relics:[],options:[],room:null,enemy:null,
  mana:3,block:0,turn:0,offers:[],event:null,log:[]};
 s.options=roomOptions(s);return s;
}
function beginFight(s,type){
 const base=type==="boss"?boss:pick(s,foes), elite=type==="elite"?1.25:1;
 const hp=Math.round((base.hp+s.floor*1.4-4)*elite);
 s.enemy={name:base.name,art:base.art,hp,maxHp:hp,attack:base.attack+Math.floor(s.floor/3)-1+(type==="elite"?1:0),poison:0,intent:"attack"};
 s.phase="combat";s.turn=1;s.mana=3+Number(s.relics.includes("mana"));s.block=s.relics.includes("shield")?5:0;
 log(s,"Battle started");
}
function winFight(s){
 const gold=10+s.floor*2+(s.room==="elite"?10:0)+(s.relics.includes("coin")?10:0);
 s.gold+=gold;s.hp=Math.min(s.maxHp,s.hp+6);
 if(random(s)<.3){s.potions++;log(s,"Potion gained");}
 log(s,"Gold earned",gold);reward(s);
}
function damage(s,n){s.enemy.hp=Math.max(0,s.enemy.hp-n-(s.relics.includes("blade")?2:0));}
function endTurn(s){
 const e=s.enemy;
 if(e.poison){e.hp=Math.max(0,e.hp-e.poison);e.poison=Math.max(0,e.poison-1);}
 if(e.hp<=0){winFight(s);return;}
 const amount=e.attack+(e.intent==="heavy"?3:0),hit=Math.max(0,amount-s.block);
 s.hp=Math.max(0,s.hp-hit);log(s,"Damage taken",hit);
 if(s.hp<=0){s.phase="lost";log(s,"Run ended");return;}
 s.block=0;s.turn++;s.mana=3+Number(s.relics.includes("mana"));
 e.intent=random(s)<.3?"heavy":"attack";
}
export function towerAction(state,action){
 if(!state||!action)return state;
 const s=structuredClone(state),{type,value}=action;
 if(type==="room"&&s.phase==="route"&&s.options.includes(value)){
  s.room=value;
  if(["combat","elite","boss"].includes(value))beginFight(s,value);
  else if(value==="event"){s.event=pick(s,events).id;s.phase="event";}
  else if(value==="loot")reward(s);
  else if(value==="rest")s.phase="rest";
  else if(value==="shop"){s.phase="shop";s.offers=rewards(s).map((x,i)=>({...x,price:12+s.floor*2+i*3}));}
  return s;
 }
 if(s.phase==="combat"&&type==="combat"){
  if(value==="potion"){
   if(!s.potions||s.hp===s.maxHp)return state;
   s.potions--;s.hp=Math.min(s.maxHp,s.hp+15+(s.relics.includes("flask")?5:0));
  }else if(value==="strike")damage(s,s.attack);
  else if(value==="guard")s.block+=6;
  else{
   const skill=skills.find(x=>x.id===value);
   if(!skill||!s.skills.includes(value)||skill.cost>s.mana)return state;
   s.mana-=skill.cost;s.mana+=skill.mana||0;s.block+=skill.block||0;
   s.hp=Math.min(s.maxHp,s.hp+(skill.heal||0));s.enemy.poison+=skill.poison||0;
   if(skill.damage)damage(s,skill.damage);
  }
  endTurn(s);return s;
 }
 if(s.phase==="event"&&type==="event"){
  const ev=events.find(x=>x.id===s.event),choice=ev?.choices[value];
  if(!choice)return state;
  switch(choice.effect){
   case "risk": if(random(s)<.5){s.gold+=20;log(s,"Gold earned",20);}else{s.hp=Math.max(1,s.hp-8);log(s,"Health lost",8);}break;
   case "snack": if(s.potions){s.potions--;s.gold+=18;log(s,"Gold earned",18);}else{log(s,"No potion available");}break;
   case "heal": s.hp=Math.min(s.maxHp,s.hp+15);log(s,"Health restored",15);break;
   case "potion": s.potions++;log(s,"Potion gained");break;
   case "power": if(s.gold>=12){s.gold-=12;s.attack+=2;log(s,"Attack increased",2);}else{log(s,"Not enough gold");return state;}break;
   default: log(s,"Safe passage");
  }
  s.phase="event-result";return s;
 }
 if(type==="continue"&&s.phase==="event-result"){finishRoom(s);return s;}
 if(type==="rest"&&s.phase==="rest"){
  if(value==="heal"){s.hp=Math.min(s.maxHp,s.hp+18);log(s,"Health restored",18);}
  else if(value==="upgrade"){s.attack+=2;log(s,"Attack increased",2);}
  else return state;
  finishRoom(s);return s;
 }
 if(type==="reward"&&s.phase==="reward"){
  if(value==="skip"){finishRoom(s);return s;}
  const item=s.offers[value];if(!item||!grant(s,item))return state;
  log(s,"Reward collected");finishRoom(s);return s;
 }
 if(type==="buy"&&s.phase==="shop"){
  const item=s.offers[value];if(!item||s.gold<item.price||!grant(s,item))return state;
  s.gold-=item.price;s.offers.splice(value,1);log(s,"Purchase complete");return s;
 }
 if(type==="leave"&&s.phase==="shop"){finishRoom(s);return s;}
 return state;
}
