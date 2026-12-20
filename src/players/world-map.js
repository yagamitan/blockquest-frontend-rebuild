export const nodes={
  harbor:[165,478], west:[365,438], square:[535,350], forge:[645,555],
  south:[790,460], archive:[790,220], east:[935,315], citadel:[1050,177],
};
export const edges=[
  ["harbor","west"],["west","square"],["west","forge"],["square","forge"],
  ["square","archive"],["forge","south"],["south","east"],["archive","east"],["east","citadel"],["archive","citadel"],
];
export const places={
  harbor:{name:"Genesis Harbor",npc:"Mr. B",story:"Every new block begins a record. Mr. B is already taking credit for your arrival."},
  square:{name:"Explorer Square",npc:"Sean",story:"Sean is looking for the village noticeboard. It was behind him the entire time."},
  forge:{name:"Relic Forge",npc:"Nori",story:"Nori can help you prepare your explorer. Equip relics before entering a trial."},
  archive:{name:"Forked Archive",npc:"Wendy",story:"Wendy is comparing two histories. A fork can lead to competing versions of a chain."},
  citadel:{name:"Validator Citadel",npc:"Mr. B",story:"The guardians are waiting. Consensus takes coordination, and a surprisingly dramatic entrance."},
};
export function nearestRoad(x,y) {
  let best={x,y,d:Infinity};
  for(const [a,b] of edges) {
    const [ax,ay]=nodes[a],[bx,by]=nodes[b], dx=bx-ax,dy=by-ay;
    const t=Math.max(0,Math.min(1,((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy)));
    const px=ax+t*dx,py=ay+t*dy,d=Math.hypot(x-px,y-py);
    if(d<best.d) best={x:px,y:py,d};
  }
  return best;
}
export function nearestNode(x,y) {
  return Object.keys(nodes).reduce((a,b)=>Math.hypot(x-nodes[a][0],y-nodes[a][1])<Math.hypot(x-nodes[b][0],y-nodes[b][1])?a:b);
}
export function route(from,to) {
  const queue=[from], previous={[from]:null};
  while(queue.length) {
    const n=queue.shift();
    if(n===to) break;
    for(const [a,b] of edges) {
      const next=a===n?b:b===n?a:null;
      if(next && !(next in previous)) {previous[next]=n; queue.push(next);}
    }
  }
  const result=[];
  for(let n=to;n;n=previous[n]) result.unshift(n);
  return result;
}
