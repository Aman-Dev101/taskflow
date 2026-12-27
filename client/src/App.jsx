import { useState } from "react";
import AuthPage from "./AuthPage";
import ProjectsPage from "./ProjectsPage";
import Board from "./Board";

export default function App() {
  const [user, setUser] = useState(() =>
   
    JSON.parse(localStorage.getItem("user"))
  );
  const [project, setProject] = useState(null);

  if (!user) return <AuthPage onLogin={setUser} />;

  function logout() {
    localStorage.clear();
    setProject(null);
    setUser(null);
  }

  if (project) return <Board project={project} onBack={() => setProject(null)} />;

  return <ProjectsPage user={user} onLogout={logout} onOpen={setProject} />;
}