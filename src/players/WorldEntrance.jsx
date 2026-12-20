import {Link} from "react-router";
import {LocalText} from "../language/LanguageContext";
import "./world-entrance.css";
export default function WorldEntrance(){
 return <section className="world-entrance" aria-labelledby="world-entrance-title">
  <div className="world-entrance__copy">
   <p className="world-entrance__eyebrow">BLOCKQUEST · WORLD GATE</p>
   <h2 id="world-entrance-title"><LocalText>Enter the Chainbound World</LocalText></h2>
   <p><LocalText>Meet the realms, customize your explorer and challenge the network guardians.</LocalText></p>
   <div className="world-entrance__tags" aria-label="World features">
    <span>✦ <LocalText>World map</LocalText></span><span>⚔ <LocalText>Guardian trials</LocalText></span>
   </div>
   <Link to="/world" className="world-entrance__button"><LocalText>Open world hall</LocalText> <span aria-hidden="true">→</span></Link>
  </div>
  <div className="world-entrance__light" aria-hidden="true"/>
 </section>;
}
