import { useId } from "react";
const colors=["#c99650","#48c9b3","#e9b954","#a18af0","#5ac9d3","#6b9df0","#f0a96b","#62dd9b","#b799ff"];
export function RelicMark({index=0,size=40}){
 const id=useId().replaceAll(":","");
 const color=colors[index%colors.length];
 const shape=index%4;
 return <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
   <defs><linearGradient id={id} x2="1" y2="1"><stop stopColor="#fff0be"/><stop offset=".4" stopColor={color}/><stop offset="1" stopColor="#153d48"/></linearGradient></defs>
   <path d="M32 3 56 17v29L32 61 8 46V17z" fill="#102a36" stroke={color} strokeWidth="2.5"/>
   <path d={["M32 9 47 30 32 53 17 30z","M32 10 38 25 54 31 38 38 32 54 25 38 10 31 25 25z","M17 19 32 12 47 19v19L32 51 17 38z","M32 11 50 23 44 44 32 53 20 44 14 23z"][shape]}
     fill={"url(#"+id+")"} stroke={color} strokeWidth="2"/>
   <path d="M23 31h18M32 20v22" stroke="#fff1c4" strokeWidth="2" opacity=".8"/>
 </svg>;
}
