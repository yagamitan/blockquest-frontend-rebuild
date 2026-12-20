import { LocalText } from "../language/LanguageContext";
import { Link } from "react-router";
import TrainingArena from "./TrainingArena";
export default function PracticePage(){
  return <section className="feature-page">
    <p className="feature-kicker"><LocalText>BLOCKQUEST · TRAINING GROUNDS</LocalText></p>
    <h1><LocalText>Practice Arena</LocalText></h1>
    <TrainingArena mode="practice"/>
    <article className="feature-card"><h2><LocalText>Market Practice Lab</LocalText></h2>
      <p><LocalText>Explore fictional prices, orders and fees without risking real funds.</LocalText></p>
      <Link to="/market-lab"><LocalText>Enter market lab →</LocalText></Link></article>
    <Link to="/"><LocalText>← Back to Main Quest</LocalText></Link>
  </section>;
}
