import { Link } from "react-router";
import "./membership.css";

const perks = [
  ["Member cosmetics", "Exclusive avatar frames, animated effects and collectible outfits."],
  ["Advanced learning", "Extra deep dives into blockchain protocols and market concepts."],
  ["Special events", "Member-only themed challenges and seasonal activities."],
  ["Profile prestige", "Distinctive membership badges and profile highlights."],
];

export default function MembershipPage() {
  return <section className="feature-page membership-page">
    <header className="membership-hero">
      <p className="feature-kicker">BLOCKQUEST · MEMBERSHIP</p>
      <h1>Explorer Membership</h1>
      <p>A future home for exclusive perks and special experiences.</p>
      <span className="membership-status">Coming soon</span>
    </header>
    <h2>Planned member benefits</h2>
    <div className="membership-grid">{perks.map(([title, description]) =>
      <article className="membership-perk" key={title}>
        <span className="membership-lock">🔒 Locked · Coming soon</span>
        <h3>{title}</h3><p>{description}</p>
      </article>
    )}</div>
    <div className="membership-notice">
      <h2>Membership access</h2>
      <p>Paid plans and member access are not available yet. No payment is collected here. Regular learning remains available.</p>
      <Link to="/">Explore learning paths →</Link>
    </div>
  </section>;
}
