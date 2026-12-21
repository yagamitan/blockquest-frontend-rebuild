import { Link } from "react-router";
import { useLanguage } from "../language/LanguageContext";

export default function GuestNotice() {
  const { t } = useLanguage();
  return (
    <aside className="guest-notice" aria-label={t("Guest mode")}>
      <div>
        <strong>{t("Guest mode")}</strong>
        <p>{t("Explore lessons and try quizzes as a guest. Your progress, scores and rewards will not be saved. Create an account to keep your records and unlock account features.")}</p>
      </div>
      <Link to="/register">{t("Register")}</Link>
    </aside>
  );
}
