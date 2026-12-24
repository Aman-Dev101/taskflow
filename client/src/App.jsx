import { useState } from "react";
import AuthPage from "./AuthPage";

export default function App() {
  const [user, setUser] = useState(() =>
    JSON.parse(localStorage.getItem("user"))
  );

  if (!user) return <AuthPage onLogin={setUser} />;

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center gap-4">
      <h1 className="text-3xl font-bold">Hello, {user.name} 👋</h1>
      <button
        className="rounded-lg bg-slate-800 px-4 py-2"
        onClick={() => { localStorage.clear(); setUser(null); }}
      >
        Log out
      </button>
    </div>
  );
}