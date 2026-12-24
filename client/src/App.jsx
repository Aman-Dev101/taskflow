import { useState } from "react";
import AuthPage from "./AuthPage";
import ProjectsPage from "./ProjectsPage";

export default function App() {
  const [user, setUser] = useState(() =>
    JSON.parse(localStorage.getItem("user"))
  );

  if (!user) return <AuthPage onLogin={setUser} />;

  function logout() {
    localStorage.clear();
    setUser(null);
  }

  return <ProjectsPage user={user} onLogout={logout} />;
}