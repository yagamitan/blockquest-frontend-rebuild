import {useId} from "react";
import AuraArt from "./AuraArt";
import "./companion-gear.css";
import { premiumArt } from "./premium-art";
export function GearPicture({item}) {
  if(item.endsWith("-aura"))return <AuraArt item={item} card/>;
  const art=premiumArt[item];
  return <img className="gear-illustration" src={art?"/images/gear/"+art[0]+"."+(art[2]||"webp"):"/images/gear/"+item+".webp"}
    style={art?{filter:"hue-rotate("+art[1]+"deg)"}:undefined} alt=""/>;
}
export function Wings({item}) {
  const id=useId().replace(/:/g,"");
  const art=premiumArt[item];
  if(!art)return null;
  return <g className="companion-wings" style={{filter:"hue-rotate("+art[1]+"deg)"}}>
    <defs><clipPath id={id+"l"}><rect x="-5" y="85" width="165" height="210"/></clipPath>
      <clipPath id={id+"r"}><rect x="160" y="85" width="165" height="210"/></clipPath></defs>
    {["l","r"].map(side=><g key={side} className={"companion-wing-"+side} clipPath={"url(#"+id+side+")"}>
      <image href={"/images/gear/"+art[0]+".webp"} x="0" y="89" width="320" height="205" preserveAspectRatio="none"/>
    </g>)}
  </g>;
}
export function Pet({item}) {
  const art=premiumArt[item];
  return art?<g className="companion-pet" style={{filter:"hue-rotate("+art[1]+"deg)"}}>
    <image href={"/images/gear/"+art[0]+".webp"} x="240" y="285" width="74" height="74"/>
  </g>:null;
}
