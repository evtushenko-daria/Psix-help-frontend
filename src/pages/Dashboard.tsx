// ЛР 4: CRUD по записям.
// ЛР 6: доступ к API только с JWT.
// ЛР 7: загрузка через fetch, скелетоны и уведомления.
import { FormEvent, useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api";
import { useToast } from "../Toast";

type Mood = { id: string; text: string; createdAt: number };

function SkeletonList() {
  return (
    <div className="space-y-3">
      {[1, 2, 3].map((i) => (
        <div key={i} className="glass h-24 animate-shimmer rounded-xl bg-white/5" />
      ))}
    </div>
  );
}

export default function Dashboard() {
  const [moods, setMoods] = useState<Mood[] | null>(null);
  const [text, setText] = useState("");
  const [busyId, setBusyId] = useState<string | null>(null);
  const [adviceById, setAdviceById] = useState<Record<string, string>>({});
  const nav = useNavigate();
  const toast = useToast();

  const load = useCallback(async () => {
    try {
      const list = await api<Mood[]>("/api/moods");
      setMoods(list);
    } catch (e) {
      const msg = e instanceof Error ? e.message : "Не удалось загрузить";
      toast(msg, "error");
      if (msg.includes("авторизац") || msg.includes("токен")) {
        localStorage.removeItem("token");
        nav("/login", { replace: true });
      }
    }
  }, [nav, toast]);

  useEffect(() => {
    load();
  }, [load]);

  async function add(e: FormEvent) {
    e.preventDefault();
    const t = text.trim();
    if (!t) return toast("Введите текст записи", "error");
    try {
      const m = await api<Mood>("/api/moods", { method: "POST", body: JSON.stringify({ text: t }) });
      setMoods((prev) => (prev ? [m, ...prev] : [m]));
      setText("");
      toast("Запись добавлена", "ok");
    } catch (err) {
      toast(err instanceof Error ? err.message : "Ошибка", "error");
    }
  }

  async function remove(id: string) {
    try {
      await api(`/api/moods/${id}`, { method: "DELETE" });
      setMoods((prev) => prev?.filter((m) => m.id !== id) ?? []);
    } catch (err) {
      toast(err instanceof Error ? err.message : "Ошибка удаления", "error");
    }
  }

  async function advice(id: string) {
    setBusyId(id);
    try {
      const { advice } = await api<{ advice: string }>(`/api/moods/${id}/advice`, { method: "POST" });
      setAdviceById((a) => ({ ...a, [id]: advice }));
      toast("Совет получен", "ok");
    } catch (err) {
      toast(err instanceof Error ? err.message : "Ошибка ИИ", "error");
    } finally {
      setBusyId(null);
    }
  }

  function logout() {
    localStorage.removeItem("token");
    nav("/login", { replace: true });
  }

  return (
    <div className="relative mx-auto min-h-screen max-w-3xl overflow-hidden p-6 pb-24">
      <div className="hero-glow" />
      <div className="accent-orb left-[-70px] top-[210px] h-44 w-44 bg-fuchsia-500/20" />
      <div className="accent-orb right-[-60px] top-[380px] h-48 w-48 bg-indigo-500/20" />
      <div className="accent-orb left-[35%] bottom-[55px] h-40 w-40 bg-cyan-500/20" />
      <span className="emoji-float left-[7%] top-[16%]">🙂</span>
      <span className="emoji-float fast right-[8%] top-[24%]">🌤️</span>
      <span className="emoji-float slow left-[14%] bottom-[16%]">🧠</span>
      <span className="emoji-float right-[11%] bottom-[14%]">✨</span>
      <span className="emoji-float fast left-[30%] top-[10%]">💫</span>
      <span className="emoji-float slow right-[24%] top-[13%]">💜</span>
      <span className="emoji-float left-[4%] bottom-[34%]">🌈</span>
      <span className="emoji-float right-[4%] bottom-[33%]">🪄</span>
      <span className="emoji-float fast left-[42%] bottom-[9%]">🌙</span>
      <span className="emoji-float slow right-[36%] bottom-[6%]">⭐</span>

      <header className="relative z-10 mb-8 flex items-center justify-between">
        <div>
          <h1 className="bg-gradient-to-r from-white via-fuchsia-100 to-indigo-200 bg-clip-text text-3xl font-bold text-transparent">Дневник настроения</h1>
          <p className="text-sm text-slate-300">Записи и советы от ИИ</p>
        </div>
        <button
          type="button"
          onClick={logout}
          className="rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-sm text-slate-200 transition hover:bg-white/10"
        >
          Выйти
        </button>
      </header>

      <form onSubmit={add} className="glass relative z-10 mb-8 p-5">
        <label className="mb-2 block text-xs font-medium uppercase tracking-wider text-slate-400">Новая запись</label>
        <textarea
          className="mb-3 min-h-[96px] w-full resize-y rounded-xl border border-white/10 bg-slate-900/50 px-4 py-3 text-white outline-none ring-violet-500/50 focus:ring-2"
          placeholder="Как вы себя чувствуете?"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button
          type="submit"
          className="rounded-xl bg-gradient-to-r from-violet-600 via-fuchsia-500 to-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-violet-900/40 transition hover:-translate-y-0.5 hover:brightness-110"
        >
          Добавить
        </button>
      </form>

      <h2 className="relative z-10 mb-3 bg-gradient-to-r from-fuchsia-300 to-indigo-300 bg-clip-text text-sm font-semibold uppercase tracking-wider text-transparent">Записи</h2>
      {moods === null ? (
        <SkeletonList />
      ) : moods.length === 0 ? (
        <p className="relative z-10 text-slate-300">Пока нет записей — добавьте первую выше.</p>
      ) : (
        <ul className="relative z-10 space-y-3">
          {moods.map((m) => (
            <li key={m.id} className="mood-card">
              <p className="whitespace-pre-wrap text-slate-100">{m.text}</p>
              <p className="mt-2 text-xs text-indigo-200/80">
                {new Date(m.createdAt).toLocaleString("ru-RU")}
              </p>
              {adviceById[m.id] && (
                <div className="mt-3 rounded-xl border border-fuchsia-400/20 bg-gradient-to-r from-fuchsia-950/35 via-violet-950/30 to-indigo-950/35 p-3 text-sm text-violet-100">
                  <span className="font-semibold text-violet-300">Совет ИИ: </span>
                  {adviceById[m.id]}
                </div>
              )}
              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  type="button"
                  disabled={busyId === m.id}
                  onClick={() => advice(m.id)}
                  className="rounded-lg border border-cyan-500/30 bg-cyan-950/40 px-3 py-1.5 text-sm text-cyan-100 transition hover:-translate-y-0.5 hover:bg-cyan-900/40 disabled:opacity-50"
                >
                  {busyId === m.id ? "Загрузка…" : "Получить совет от ИИ"}
                </button>
                <button
                  type="button"
                  onClick={() => remove(m.id)}
                  className="rounded-lg border border-rose-500/30 bg-rose-950/30 px-3 py-1.5 text-sm text-rose-200 transition hover:-translate-y-0.5 hover:bg-rose-900/30"
                >
                  Удалить
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
