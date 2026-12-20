import { useState } from "react";
import { LocalText } from "../language/LanguageContext";
import "./character-presets.css";

const presets = [
  ["Harbor Scholar", "human", "feminine", "#f3d2af", "#75452f", "long", "slim", "mage"],
  ["Night Ranger", "human", "masculine", "#a96f4f", "#302b42", "swept", "average", "ranger"],
  ["Frost Sentinel", "human", "neutral", "#d9a278", "#e2e6ef", "long", "broad", "warden"],
  ["Ember Fox", "fox", "feminine", "#d9a278", "#b85b91", "long", "slim", "ranger"],
  ["Circuit Keeper", "automaton", "neutral", "#704735", "#5a72c7", "short", "average", "warden"],
  ["Golden Voyager", "fox", "masculine", "#d9a278", "#e5bd70", "swept", "average", "mage"],
];

export default function CharacterPresets({ onSelect, disabled }) {
  const [selected,setSelected]=useState(null);
  const artOrder=[1,0,2,3,4,5];
  return <section className="character-presets">
    <h3><LocalText>Portrait presets</LocalText></h3>
    <p><LocalText>Choose a starting look, then adjust the details below.</LocalText></p>
    <div className="character-presets-grid">{presets.map(([name,species,presentation,skin,hair,style,build,classKey],i)=>
      <button type="button" key={name} disabled={disabled} aria-pressed={selected===i} onClick={()=>{setSelected(i);onSelect({appearance:{species,presentation,skin,hair,style,build},classKey});}}>
        <img src={"/images/character-studio/"+artOrder[i]+".webp"} alt="" />
        <span><LocalText>{name}</LocalText></span>
      </button>
    )}</div>
  </section>;
}
