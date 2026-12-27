import { useState } from "react";
import AuthPage from "./AuthPage";
import ProjectsPage from "./ProjectsPage";
import Board from "./Board";
import TopBar from "./TopBar";

export default function App() {
  const [user, setUser] = useState(() =>
    JSON.parse(localStorage.getItem("user"))
  );
  const [project, setProject] = useState(null);

  function logout() {
    localStorage.clear();
    setUser(null);
    setProject(null);
  }

  if (!user) return <AuthPage onLogin={setUser} />;

  return (
    <div className="min-h-screen bg-slate-950">
      <TopBar />
      {project ? (
        <Board project={project} onBack={() => setProject(null)} />
      ) : (
        <ProjectsPage user={user} onLogout={logout} onOpen={setProject} />
      )}
    </div>
  );
}