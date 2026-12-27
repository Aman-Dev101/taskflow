import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { api } from "./api";

export default function ProjectsPage({ user, onLogout, onOpen }) {
  const [projects, setProjects] = useState([]);
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    api("/api/projects")
      .then(setProjects)
      .catch((err) => setError(err.message));
  }, []);

  async function addProject(e) {
    e.preventDefault();
    if (!name.trim()) return;
    setError("");
    try {
      const project = await api("/api/projects", {
        method: "POST",
        body: { name },
      });
      setProjects((list) => [project, ...list]);
      setName("");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6">
      <div className="mx-auto max-w-4xl space-y-6">
        <header className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">Hello, {user.name} 👋</h1>
          <button onClick={onLogout} className="rounded-lg bg-slate-800 px-4 py-2">
            Log out
          </button>
        </header>

        <form onSubmit={addProject} className="flex gap-2">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="New project name"
            className="flex-1 rounded-lg bg-slate-900 px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <button className="rounded-lg bg-indigo-600 px-5 font-semibold">
            Add
          </button>
        </form>

        {error && <p className="text-red-400">{error}</p>}

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <motion.div
              key={p.id}
              onClick={() => onOpen(p)}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -6 }}
              className="cursor-pointer rounded-xl border border-slate-800 bg-slate-900 p-5 hover:border-indigo-500"
            >
              <h2 className="font-semibold">{p.name}</h2>
              <p className="mt-1 text-sm text-slate-400">
                {p.description || "No description"}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}