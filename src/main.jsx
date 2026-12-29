
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import { LanguageProvider } from "./language/LanguageContext";
import App from "./App.jsx";
import { AuthProvider } from "./auth/AuthContext.jsx";
import "./index.css";
import "./lessons/home.css";
import "./lessons/home-final.css";
import "./lessons/home-night.css";
import "./lessons/lesson-night.css";
import "./players/features-night.css";
import "./mobile.css";
import "./lessons/home-layout-fix.css";
import "./lessons/home-adventure.css";
import "./lessons/home-finish.css";
import "./lessons/home-cinematic.css";

createRoot(document.getElementById("root")).render(
  <LanguageProvider>
  <AuthProvider>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </AuthProvider>
  </LanguageProvider>,
);
