import { Link } from "react-router";
import { useLanguage } from "../language/LanguageContext";

export default function GuestNotice() {
  const { t } = useLanguage();
  return (
    <aside className="guest-notice" aria-label={t("Guest mode")}>
      <div>
        <strong>{t("Guest mode")}</strong>
        <p>{t("Try the first lesson of each path and its quiz as a guest. Records and rewards are not saved. Register to unlock the full paths and save progress.")}</p>
      </div>
      <Link to="/register">{t("Register")}</Link>
    </aside>
  );
}
