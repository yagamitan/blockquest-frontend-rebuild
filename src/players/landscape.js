export const stops = {
  harbor: [205, 530], square: [345, 342], forge: [655, 515],
  archive: [710, 273], citadel: [1044, 175],
};
export const trails = [
  ['harbor','square', [[205,530],[240,493],[220,462],[243,435],[292,419],[343,389],[345,342]]],
  ['harbor','forge', [[205,530],[240,493],[315,492],[390,500],[475,519],[558,536],[610,530],[655,515]]],
  ['square','archive', [[345,342],[408,315],[482,310],[555,296],[623,273],[710,273]]],
  ['forge','archive', [[655,515],[620,470],[620,416],[655,365],[683,316],[710,273]]],
  ['archive','citadel', [[710,273],[781,260],[855,229],[920,221],[986,188],[1044,175]]],
];
export const places = {
  harbor:{name:'Genesis Harbor',npc:'Mr. B',story:'A new voyage begins at the harbor.'},
  square:{name:'Explorer Square',npc:'Sean',story:'Sean has found the noticeboard. It was behind him all along.'},
  forge:{name:'Relic Forge',npc:'Nori',story:'Nori is preparing equipment for the expedition.'},
  archive:{name:'Forked Archive',npc:'Wendy',story:'Wendy is comparing two competing chain histories.'},
  citadel:{name:'Validator Citadel',npc:'Mr. B',story:'The guardians await beyond the gates.'},
};
const distance = (a,b) => Math.hypot(a[0]-b[0],a[1]-b[1]);
export function nearestStop(p) {
  return Object.keys(stops).reduce((a,b)=>distance(p,stops[a])<distance(p,stops[b])?a:b);
}
export function trailRoute(from,to) {
  const queue=[[from,[]]], seen=new Set([from]);
  while(queue.length) {
    const [at,points]=queue.shift();
    if(at===to) return points.length?points:[stops[to]];
    for(const [a,b,line] of trails) {
      const next=a===at?b:b===at?a:null;
      if(!next || seen.has(next)) continue;
      seen.add(next);
      queue.push([next,[...points,...(a===at?line.slice(1):[...line].reverse().slice(1))]]);
    }
  }
  return [];
}
