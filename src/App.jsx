import { Navigate, Route, Routes } from "react-router";
import { useAuth } from "./auth/AuthContext";
import Layout from "./layout/Layout";
import Login from "./auth/Login";
import Register from "./auth/Register";
import LessonList from "./lessons/LessonList";
import LessonDetail from "./lessons/LessonDetail";
import LessonExam from "./lessons/LessonExam";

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
        <Route path="/lessons/:id" element={<LessonDetail />} />
        <Route path="/lessons/:id/exam" element={<LessonExam />} />
        <Route path="*" element={<p>Page not found.</p>} />
      </Route>
    </Routes>
  );
}
