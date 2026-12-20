import TowerQuest from "./players/TowerQuest";
import AcademyHall from "./players/AcademyHall";
import WorldHall from "./players/WorldHall";
import MembershipPage from "./players/MembershipPage";
import AboutPage from "./players/AboutPage";
import ContactPage from "./players/ContactPage";
import AdminPage from "./players/AdminPage";
import NewsPage from "./players/NewsPage";
import MarketLab from "./players/MarketLab";
import ArcadePage from "./players/ArcadePage";
import VoidPatrol from "./players/VoidPatrol";
import GameViewport from "./players/GameViewport";
import VaultExpedition from "./players/VaultExpedition";
import { LedgerLegends, ConsensusArena } from "./players/ArcadeTitles";
import ShopPage from "./players/ShopPage";
import PracticePage from "./players/PracticePage";
import QuestPage from "./players/QuestPage";
import OAuthCallback from "./auth/OAuthCallback";
import { Navigate, Route, Routes } from "react-router";
import { useAuth } from "./auth/AuthContext";
import Layout from "./layout/Layout";
import Login from "./auth/Login";
import Register from "./auth/Register";
import LessonList from "./lessons/LessonList";
import LessonDetail from "./lessons/LessonDetail";
import LessonExam from "./lessons/LessonExam";
import PlayerPage from "./players/PlayerPage";

function GuestOnly({ children }) {
  const { token } = useAuth();
  return token ? <Navigate to="/" replace /> : children;
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<LessonList />} />
        <Route
          path="/register"
          element={<GuestOnly><Register /></GuestOnly>}
        />
        <Route path="/login" element={<GuestOnly><Login /></GuestOnly>} />
        <Route path="/auth/callback" element={<OAuthCallback />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/news" element={<NewsPage />} />
        <Route path="/news/manage" element={<NewsPage manage />} />
        <Route path="/membership" element={<MembershipPage />} />
        <Route path="/arena" element={<WorldHall initialTab="duels" />} />
        <Route path="/academy" element={<AcademyHall />} />
        <Route path="/world" element={<WorldHall />} />
        <Route path="/shop" element={<ShopPage />} />
        <Route path="/arcade" element={<ArcadePage />} />
        <Route path="/arcade/void-patrol" element={<GameViewport><VoidPatrol /></GameViewport>} />
        <Route path="/arcade/cipher-reactor" element={<Navigate to="/arcade" replace />} />
        <Route path="/arcade/ledger-legends" element={<LedgerLegends />} />
        <Route path="/arcade/consensus-arena" element={<ConsensusArena />} />
        <Route path="/arcade/chainspire-tower" element={<TowerQuest />} />
        <Route path="/arcade/vault-expedition" element={<VaultExpedition />} />
        <Route path="/practice" element={<PracticePage />} />
        <Route path="/market-lab" element={<MarketLab />} />
        <Route path="/quests" element={<QuestPage />} />
        <Route path="/challenges" element={<QuestPage challenges />} />
        <Route path="/profile" element={<PlayerPage />} />
        <Route path="/leaderboard" element={<PlayerPage leaderboard />} />
        <Route path="/lessons/:id" element={<LessonDetail />} />
        <Route path="/lessons/:id/exam" element={<LessonExam />} />
        <Route path="*" element={<p>Page not found.</p>} />
      </Route>
    </Routes>
  );
}

