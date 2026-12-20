import {useId} from "react";
export default function AuraArt({item,card=false}){
 const id=useId().replace(/:/g,"");
 const color=item==="ember-aura"?"#ff8850":item==="astral-aura"?"#bd8cff":"#6ce9ff";
 if(card)return <svg className="gear-illustration" viewBox="0 0 120 120" aria-hidden="true">
  <circle cx="60" cy="60" r="35" fill={color} opacity=".13"/>
  {[0,60,120].map(r=><ellipse key={r} cx="60" cy="60" rx="44" ry="15" transform={`rotate(${r} 60 60)`} fill="none" stroke={color} strokeWidth="2"/>)}
  <path d="M60 36 65 54 84 60 65 65 60 84 55 65 36 60 55 54Z" fill={color}/>
 </svg>;
 return <g className="equipment-aura" style={{color}}>
  <defs><radialGradient id={id}><stop stopColor={color} stopOpacity=".34"/><stop offset="1" stopColor={color} stopOpacity="0"/></radialGradient></defs>
  <ellipse cx="160" cy="236" rx="149" ry="172" fill={`url(#${id})`}/>
  <ellipse cx="160" cy="411" rx="85" ry="14" fill="none" stroke={color} strokeWidth="2" opacity=".8"/>
  {[0,1,2,3,4,5].map((n)=><path key={n} className="aura-spark" style={{animationDelay:n*-.38+"s"}} transform={`translate(${45+n*45} ${120+(n%3)*88})`} d="M0 -7 2 -2 7 0 2 2 0 7 -2 2 -7 0 -2 -2Z" fill={color}/>)}
 </g>;
}
