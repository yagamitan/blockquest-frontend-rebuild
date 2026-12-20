import { useId } from "react";

export const sets = {
  "Grand Fleet": ["pirate-hat","pirate-coat"],
  "Hidden Village": ["shinobi-visor","shinobi-jacket"],
  "Soul Reaper": ["soul-robe","soul-greaves"],
  "Cyber Knight": ["cyber-visor","cyber-knight","cyber-greaves"],
  "Crimson Knight": ["crimson-visor","crimson-knight","crimson-greaves"],
  "Nebula Regalia": ["oracle-crown","nebula-coat","prism-leggings"],
  "Harbor Sentinel": ["fork-visor","harbor-mantle","validator-greaves"],
  "Festival Circuit": ["penguin-cap","pixel-robe","pudding-shoes"],
};
const colors={Common:"#83b4b4",Rare:"#53bce9",Epic:"#b894ff",Legendary:"#f3b95c"};
export default function GearArt({item}) {
 const id=useId().replaceAll(":",""),c=colors[item.rarity]||colors.Common;
 const shapes={
  head:<><path d="M26 77 34 45 47 57 60 29 73 57 88 44 95 77 84 88 37 88Z"/><path d="M30 76Q60 85 91 76L86 90 36 90Z"/><path d="M60 49 70 65 60 78 50 65Z" fill="#e9fff6"/></>,
  body:<><path d="M43 30 60 39 77 30 96 41 110 73 94 81 83 61 88 104 32 104 37 61 26 81 10 73 24 41Z"/><path d="M43 30 60 50 77 30 72 56 60 67 48 56Z" fill="#d6bb73"/><path d="M36 84 84 84 85 94 35 94Z" fill="#26374d"/></>,
  legs:<><path d="M33 27 87 27 91 55 82 107 61 107 59 65 53 107 30 107 28 56Z"/><path d="M31 57 51 61 49 80 30 76Z M65 61 88 57 86 76 65 80Z" fill="#d6bb73"/></>,
  feet:<><path d="M26 32 52 32 51 78 60 90 58 102 13 102 12 91 25 77Z M69 32 94 32 94 77 108 90 108 102 65 102 64 91 70 77Z"/><path d="M24 34H53V46H24Z M68 34H96V46H68Z" fill="#d6bb73"/></>,
  focus:<><path d="M55 56 65 56 68 111 52 111Z" fill="#b78c52"/><path d="M60 9 84 35 60 69 36 35Z"/><path d="M60 9 50 35 60 69 70 35Z" fill="#e6fff7"/></>,
  charm:<><path d="M48 28Q60 10 72 28L72 39 48 39Z" fill="none" stroke="#d6bb73" strokeWidth="6"/><path d="M60 36 91 56 85 87 60 105 35 87 29 56Z"/><path d="M60 47 77 68 60 91 43 68Z" fill="#e6fff7"/></>
 };
 return <svg viewBox="0 0 120 120" role="img" aria-label={item.name} className="gear-art">
  <defs><linearGradient id={id} x2=".8" y2="1"><stop stopColor="#f0e5c1"/><stop offset=".28" stopColor={c}/><stop offset="1" stopColor="#20354c"/></linearGradient></defs>
  <circle cx="60" cy="60" r="51" fill={c} opacity=".09"/>
  <g fill={`url(#${id})`} stroke="#d5c28e" strokeWidth="2" strokeLinejoin="round">{shapes[item.slot]}</g>
 </svg>;
}
