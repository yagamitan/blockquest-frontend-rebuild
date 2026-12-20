import {useId} from "react";
import ExplorerFigure from "./ExplorerFigure";
import "./walking-figure.css";

export default function WalkingFigure({profile,walking}) {
  const id=useId().replace(/:/g,"");
  if(!walking)return <ExplorerFigure player={profile}/>;
  const clips={
    core:"M0 0 H320 V170 H205 L210 218 L205 275 H115 L110 218 L115 170 H0Z",
    leftArm:"M0 170 H115 L110 218 L115 275 H0Z",
    rightArm:"M205 170 H320 V275 H205 L210 218Z",
    leftLeg:"M0 275 H160 V440 H0Z",
    rightLeg:"M160 275 H320 V440 H160Z",
  };
  return <svg className="walking-figure" viewBox="0 0 320 450" aria-label="Walking explorer" role="img">
    <defs>{Object.entries(clips).map(([key,d])=><clipPath key={key} id={id+key}><path d={d}/></clipPath>)}</defs>
    {["leftLeg","rightLeg","leftArm","rightArm","core"].map(key=>
      <g key={key} className={"walk-part walk-"+key}>
        <g clipPath={"url(#"+id+key+")"}><ExplorerFigure player={profile}/></g>
      </g>)}
  </svg>;
}
