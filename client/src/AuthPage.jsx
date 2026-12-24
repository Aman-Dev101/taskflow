import { useState } from "react";
import { motion } from "motion/react";
import { api } from "./api";

const input =
  "w-full rounded-lg bg-slate-800 px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500";

export default function AuthPage({ onLogin }) {
  const [isSignup, setIsSignup] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      if (isSignup) {
        await api("/api/auth/signup", { method: "POST", body: form });
      }
      const data = await api("/api/auth/login", { method: "POST", body: form });
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      onLogin(data.user);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-4">
      <motion.form
        onSubmit={submit}
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-sm space-y-4 rounded-2xl bg-slate-900 p-8 shadow-xl"
      >
        <h1 className="text-3xl font-bold text-indigo-400">TaskFlow</h1>
        <p className="text-slate-400">
          {isSignup ? "Create your account" : "Welcome back"}
        </p>

        {isSignup && (
          <motion.input
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className={input}
            name="name"
            placeholder="Name"
            value={form.name}
            onChange={change}
            required
          />
        )}
        <input className={input} name="email" type="email" placeholder="Email"
          value={form.email} onChange={change} required />
        <input className={input} name="password" type="password" placeholder="Password"
          value={form.password} onChange={change} required />

        {error && <p className="text-sm text-red-400">{error}</p>}

        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          disabled={loading}
          className="w-full rounded-lg bg-indigo-600 py-3 font-semibold disabled:opacity-50"
        >
          {loading ? "Please wait..." : isSignup ? "Sign up" : "Log in"}
        </motion.button>

        <button
          type="button"
          onClick={() => { setIsSignup(!isSignup); setError(""); }}
          className="w-full text-sm text-slate-400 hover:text-white"
        >
          {isSignup ? "Have an account? Log in" : "New here? Sign up"}
        </button>
      </motion.form>
    </div>
  );
}