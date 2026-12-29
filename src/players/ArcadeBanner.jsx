import { Link } from "react-router";
import { useLanguage } from "../language/LanguageContext";
import "./arcade-banner.css";

export default function ArcadeBanner() {
  const { t } = useLanguage();
  return (
    <section className="home-arcade-banner" aria-labelledby="home-arcade-title">
      <div className="home-arcade-banner__copy">
        <span className="home-arcade-banner__label">✦ BLOCKQUEST ARCADE</span>
        <h2 id="home-arcade-title">{t("Arcade Hall")}</h2>
        <p>{t("Take a break with crypto-themed games and challenges.")}</p>
      </div>
      <Link to="/arcade" className="home-arcade-banner__link">{t("Explore games")} <span aria-hidden="true">→</span></Link>
    </section>
  );
}
