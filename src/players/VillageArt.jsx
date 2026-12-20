import { memo } from "react";
import { nodes,edges,places,nearestRoad } from "./world-map";

let seed=47;
function random(){seed=(seed*16807)%2147483647;return (seed-1)/2147483646;}
const foliage=Array.from({length:180},()=>({x:random()*1200,y:random()*720,s:.55+random()*.65}))
  .filter(p=>nearestRoad(p.x,p.y).d>65 &&
    Object.values(nodes).every(([x,y])=>Math.hypot(p.x-x,p.y-y+40)>100));
const flecks=Array.from({length:350},()=>[random()*1200,random()*720,random()]);
function Building({type}) {
  const roof=type==="citadel"?"#b78647":type==="archive"?"#7562ac":type==="forge"?"#b36a42":type==="square"?"#397b9d":"#267f84";
  return <g stroke="#23374a" strokeWidth="2.5" strokeLinejoin="round">
    <ellipse cx="0" cy="2" rx="64" ry="18" fill="#122e35" opacity=".38" stroke="none"/>
    <path d="M-53-13 L0-36 54-13 0 12Z" fill="#738678"/>
    <path d="M-44-53 L0-71 44-52 0-31Z" fill="#c0a88a"/>
    <path d="M-44-53 L0-31 0 3 -44-18Z" fill="#927d69"/>
    <path d="M0-31 L44-52 44-18 0 3Z" fill="#655f60"/>
    <path d="M-50-55 L-4-91 49-55 0-30Z" fill={roof}/>
    <path d="M-50-55 L-4-91 0-30Z" fill="#e5ca91" opacity=".22"/>
    <path d="M-50-55 L0-30 49-55" fill="none" stroke="#e7c481" strokeWidth="4"/>
    <path d="M-34-34 L-23-29 -23-14 -34-19Z M-17-26 L-7-21 -7-6 -17-10Z" fill="#8ce5d0"/>
    <path d="M13-24 L25-30 25-11 13-5Z" fill="#ffe3a0"/>
    {(type==="citadel" || type==="archive") && <g transform="translate(0 -68)">
      <path d="M-14 0 V-30 L0-39 14-30 V0 L0 7Z" fill="#a89b8d"/>
      <path d="M-19-29 L0-56 19-29 0-20Z" fill={roof} stroke="#e6bd74"/>
      <path d="M0-53 V-70" stroke="#f4c979"/><circle cy="-72" r="4" fill="#65e8d2"/>
    </g>}
    <path d="M-4-90 V-104 l15 5 -15 5" fill="#e6bb64" stroke="#e6bb64"/>
  </g>;
}
function VillageArt() {
  return <>
    <defs>
      <linearGradient id="v-ground" x2=".9" y2="1"><stop stopColor="#244e52"/><stop offset=".48" stopColor="#46735c"/><stop offset="1" stopColor="#203e46"/></linearGradient>
      <linearGradient id="v-water" x2=".8" y2="1"><stop stopColor="#0d526b"/><stop offset=".5" stopColor="#198c9b"/><stop offset="1" stopColor="#164762"/></linearGradient>
      <pattern id="v-grass" width="31" height="27" patternUnits="userSpaceOnUse"><path d="M4 12 l3-4 1 4 M21 23 l2-5 2 4" stroke="#b1c78c" opacity=".24" fill="none"/></pattern>
      <pattern id="v-stone" width="26" height="14" patternUnits="userSpaceOnUse"><path d="M0 0 H26 M0 7 H26 M7 0 V7 M19 7 V14" stroke="#5c574f" opacity=".55" fill="none"/></pattern>
      <g id="v-tree" stroke="#203c40" strokeWidth="2">
        <ellipse cy="2" rx="19" ry="6" fill="#1b3436" opacity=".45" stroke="none"/>
        <path d="M-3 1 L-4-23 4-23 4 1Z" fill="#806448"/>
        <path d="M0-55 L-17-34 -11-34 -22-19 Q0-7 22-19 L11-34 17-34Z" fill="#376753"/>
        <path d="M0-55 L-14-35 -2-39 12-34Z" fill="#76a876" stroke="none"/>
        <path d="M-13-24 Q0-16 14-24" fill="none" stroke="#83a982"/>
      </g>
      <g id="v-rock" stroke="#344951" strokeWidth="2"><path d="M-13 0 L-9-12 0-17 12-10 17 0 2 5Z" fill="#627d80"/><path d="M-9-12 L0-17 12-10 1-7Z" fill="#9badaa"/></g>
    </defs>
    <rect width="1200" height="720" fill="url(#v-ground)"/>
    <rect width="1200" height="720" fill="url(#v-grass)"/>
    <path d="M0 70 Q130 115 230 48 T450 4 L460 0 H0Z M0 625 Q180 560 300 626 T570 720 H0Z M935 720 Q960 590 1200 560 V720Z" fill="url(#v-water)" stroke="#83c2b5" strokeWidth="4"/>
    <path d="M365 0 Q310 95 405 180 T500 310 Q540 405 455 490 T430 720 H495 Q450 605 525 520 T565 335 Q550 220 465 152 T430 0Z" fill="url(#v-water)" stroke="#6ab3ab" strokeWidth="4"/>
    {flecks.slice(0,130).map(([x,y,r],i)=><path key={i} d={`M${x} ${y} l${4+r*9} -2`} stroke={r>.5?"#9bc795":"#1d4c50"} opacity=".4" strokeWidth="2"/>)}
    {edges.map(([a,b])=>{
      const [x,y]=nodes[a],[u,v]=nodes[b], d=`M${x} ${y} L${u} ${v}`;
      return <g key={a+b} fill="none" strokeLinecap="round">
        <path d={d} stroke="#263f43" strokeWidth="46"/>
        <path d={d} stroke="#b39c77" strokeWidth="39"/>
        <path d={d} stroke="url(#v-stone)" strokeWidth="36"/>
        <path d={d} stroke="#e1c99c" strokeWidth="1.5" strokeDasharray="4 13" opacity=".8"/>
      </g>;
    })}
    {foliage.map((p,i)=><use key={i} href={i%9===0?"#v-rock":"#v-tree"} transform={`translate(${p.x} ${p.y}) scale(${p.s})`}/>)}
    {Object.entries(places).sort(([a],[b])=>nodes[a][1]-nodes[b][1]).map(([key,p])=>{
      const [x,y]=nodes[key];
      return <g key={key} transform={`translate(${x} ${y-30})`}>
        <Building type={key}/>
        <g transform="translate(-9 20)"><circle r="10" fill="#18394a" stroke="#e3bc72" strokeWidth="2"/><path d="M-4 0 L0-5 4 0 0 5Z" fill="#8ef3d7"/></g>
        <text x="0" y="47" textAnchor="middle" fill="#fff0c7" stroke="#19333d" strokeWidth="4" paintOrder="stroke" fontSize="14" fontWeight="700">{p.name}</text>
      </g>;
    })}
  </>;
}
export default memo(VillageArt);
