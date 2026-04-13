// ЛР 3: страница Login.
// ЛР 5: вход и сохранение JWT.
// ЛР 7: fetch + уведомления об ошибках.
import { FormEvent, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useToast } from "../Toast";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const nav = useNavigate();
  const toast = useToast();
  if (localStorage.getItem("token")) return <Navigate to="/dashboard" replace />;

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Ошибка входа");
      localStorage.setItem("token", data.token);
      nav("/dashboard", { replace: true });
    } catch (err) {
      toast(err instanceof Error ? err.message : "Ошибка", "error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden p-6">
      <div className="hero-glow" />
      <span className="emoji-float slow left-[10%] top-[20%]">🌙</span>
      <span className="emoji-float fast right-[15%] top-[18%]">✨</span>
      <span className="emoji-float left-[18%] bottom-[20%]">💜</span>
      <span className="emoji-float slow right-[12%] bottom-[18%]">🫶</span>
      <span className="emoji-float fast left-[35%] top-[9%]">🌈</span>
      <span className="emoji-float slow right-[34%] top-[11%]">💫</span>
      <span className="emoji-float left-[7%] bottom-[34%]">😊</span>
      <span className="emoji-float right-[7%] bottom-[36%]">⭐</span>

      <div className="glass w-full max-w-md p-8">
        <h1 className="mb-1 text-center text-3xl font-bold tracking-tight text-white">AI Mood Tracker</h1>
        <p className="mb-8 text-center text-sm text-slate-300">Войдите, чтобы вести дневник настроения</p>
        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-xs font-medium uppercase tracking-wider text-slate-400">Логин</label>
            <input
              className="w-full rounded-xl border border-white/10 bg-slate-900/50 px-4 py-3 text-white outline-none ring-violet-500/50 focus:ring-2"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium uppercase tracking-wider text-slate-400">Пароль</label>
            <input
              type="password"
              className="w-full rounded-xl border border-white/10 bg-slate-900/50 px-4 py-3 text-white outline-none ring-violet-500/50 focus:ring-2"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-gradient-to-r from-violet-600 via-fuchsia-500 to-indigo-600 py-3 font-semibold text-white shadow-lg shadow-violet-900/40 transition hover:-translate-y-0.5 hover:brightness-110 disabled:opacity-50"
          >
            {loading ? "Вход…" : "Войти"}
          </button>
        </form>
      </div>
    </div>
  );
}
