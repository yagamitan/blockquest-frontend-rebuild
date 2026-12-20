import { useId } from "react";
import AuraArt from "./AuraArt";
import {Wings, Pet, premiumArt} from "./CompanionGear";
import LegacyExplorerFigure from "./LegacyExplorerFigure";

const skins=["#f3d2af","#d9a278","#a96f4f","#704735","#53362d"];
const hairs=["#302b42","#75452f","#e5bd70","#e2e6ef","#5a72c7","#b85b91"];
const eyes=["#44c9bd","#6389e8","#b47ae8","#e6ad47","#69af69"];
const file=key=>premiumArt[key]?"/images/gear/"+premiumArt[key][0]+"."+(premiumArt[key][2]||"webp"):"/images/wearables/"+key+".webp";

export default function ExplorerFigure({player,className=""}) {
 const mask=useId().replace(/:/g,"");
 const a=player?.appearance || {}, e=player?.equipped || {};
 const painted=true;
 const headStyle=a.species==="automaton"?5:a.species==="fox"?(a.style==="long"?4:3):
   a.style==="short"?0:a.style==="long"?1:a.presentation==="feminine"||a.face&&a.face!=="oval"?2:-1;
 const si=Math.max(0,skins.indexOf(a.skin)); 
 const skinIndex=a.skin ? Math.max(0,skins.indexOf(a.skin)) : 1;
 const hi=Math.max(0,hairs.indexOf(a.hair)), ei=Math.max(0,eyes.indexOf(a.eyes));
 const hood=e.head==="apprentice-hood";
 const positions=painted ? {
  head:e.head==="pirate-hat"?[83,12,154,92]:e.head==="shinobi-visor"?[94,87,132,38]:hood?[91,27,140,153]:e.head==="fork-visor"?[112,103,96,29]:[95,29,130,69],
  body:[73,170,174,133], legs:[119,275,82,123], feet:[109,329,102,87],
  focus:e.focus==="genesis-crystal"?[244,204,47,64]:[230,178,30,151],
  charm:[146,191,28,39]
 } : {
  head:hood?[105,40,110,129]:e.head==="fork-visor"?[116,96,88,26]:[108,34,104,55],
  body:[68,160,186,143], legs:[107,275,106,100], feet:[91,341,138,73],
  focus:e.focus==="genesis-crystal"?[245,210,45,58]:[230,178,30,139],
  charm:[146,184,28,37]
 };
 function layer(slot) {
  if(!e[slot])return null;
  const [x,y,width,height]=positions[slot];
  return <image style={premiumArt[e[slot]]?{filter:"hue-rotate("+premiumArt[e[slot]][1]+"deg)"}:undefined} transform={slot==="focus"&&e.focus!=="genesis-crystal"?"rotate(12 245 265)":undefined} key={slot} href={file(e[slot])} x={x} y={y} width={width} height={height}
    preserveAspectRatio="none" mask={slot==="head"&&hood?"url(#"+mask+")":undefined}/>;
 }
 return <svg className={"explorer-figure "+className} viewBox="0 0 320 450" role="img" aria-label="Explorer wearing selected equipment">
  <defs><mask id={mask} maskUnits="userSpaceOnUse" x="0" y="0" width="320" height="450">
   <rect width="320" height="450" fill="white"/>
   <ellipse cx="160" cy={painted?125:113} rx={painted?43:36} ry={painted?43:38} fill="black"/>
  </mask><clipPath id={mask+"-bare"}><rect width="320" height="383"/></clipPath><clipPath id={mask+"-body"}><path d={(headStyle<0?"M0 0 H320 V170 H0Z ":"")+(e.body?"M120 170 H200 L207 230 L200 280 H120 L113 230Z M0 280 H320 V450 H0Z":"M0 170 H320 V450 H0Z")}/></clipPath></defs>
  {e.aura && <AuraArt item={e.aura}/>}
  <Wings item={e.wings}/>
  {painted ? <>
   <ellipse cx="160" cy="413" rx="55" ry="9" fill="#071624" opacity=".35"/>
   <g clipPath={!e.feet?"url(#"+mask+"-bare)":undefined}><g clipPath={"url(#"+mask+"-body)"}>
    <image href={file("human-"+skinIndex+"-"+hi)} x="47" y="32" width="227.4" height="383.2" preserveAspectRatio="none"/>
    <image href={file("eyes-"+ei)} x="47" y="32" width="227.4" height="383.2" preserveAspectRatio="none"/>
   </g></g>
   {!e.feet && <g fill={a.skin || "#d9a278"} stroke="#795445" strokeWidth="1"><path d="M119 377 Q117 386 109 394 Q104 402 111 405 L133 404 Q139 401 137 394 L134 377Z"/><path d="M186 377 L183 395 Q181 402 188 404 L210 405 Q217 402 211 395 Q203 386 201 377Z"/></g>}
   {headStyle>=0 && <path d="M149 146 L171 146 L174 181 Q160 187 146 181Z"
     fill={a.species==="automaton"?"#576778":a.skin || "#d9a278"} stroke="#493b44" strokeWidth="1.2"/>}
   {headStyle>=0 && <g>
    <image href={file("head-"+headStyle+"-"+(headStyle===5?0:skinIndex)+"-"+(headStyle===5?0:hi))}
      x={a.face==="round"?90:a.face==="angular"?97:94} y="30"
      width={a.face==="round"?140:a.face==="angular"?126:132} height={a.style==="long"||headStyle===4?156:145} preserveAspectRatio="none"/>
    <image href={file("head-eyes-"+headStyle+"-"+ei)}
      x={a.face==="round"?90:a.face==="angular"?97:94} y="30"
      width={a.face==="round"?140:a.face==="angular"?126:132} height={a.style==="long"||headStyle===4?156:145} preserveAspectRatio="none"/>
   </g>}
  </> : <svg x="0" y="0" width="320" height="450" viewBox="0 0 320 450">
   <LegacyExplorerFigure player={{...player,equipped:{}}}/>
  </svg>}
  {["legs","feet","body","head","focus","charm"].map(layer)}
  <Pet item={e.pet}/>
  {e.body && <g fill={a.skin || "#d9a278"} stroke="#805746" strokeWidth="1.2" strokeLinejoin="round">
   <path d="M79 274 Q74 276 72 284 L70 291 Q71 294 74 291 L78 284 L76 292 Q78 295 81 290 L86 282Z"/>
   {!e.focus && <path d="M241 274 Q246 276 248 284 L250 291 Q249 294 246 291 L242 284 L244 292 Q242 295 239 290 L234 282Z"/>}
  </g>}
  {e.focus && e.focus!=="genesis-crystal" && <g stroke="#85533e" strokeWidth="1.2" strokeLinejoin="round">
   <path d="M231 254 Q235 250 240 254 L246 258 Q252 258 253 263 L251 270 Q249 275 243 274 L235 270 Q229 266 231 254Z" fill={a.skin || "#d9a278"}/>
   <path d="M240 259 Q246 256 250 261 M240 264 Q246 261 251 265 M241 269 Q246 266 250 269" fill="none" strokeWidth="1.1"/>
   <path d="M232 257 Q235 252 239 256 L245 261 Q247 264 244 266 Q241 266 237 262" fill={a.skin || "#d9a278"}/>
  </g>}
 </svg>;
}
