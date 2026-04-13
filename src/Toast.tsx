// ЛР 7: уведомления об ошибках и успехе.
import { createContext, useCallback, useContext, useState, type ReactNode } from "react";

type Toast = { id: number; message: string; kind: "error" | "ok" };

const Ctx = createContext<(msg: string, kind?: Toast["kind"]) => void>(() => {});

export function ToastProvider({ children }: { children: ReactNode }) {
  const [list, setList] = useState<Toast[]>([]);
  const push = useCallback((message: string, kind: Toast["kind"] = "error") => {
    const id = Date.now();
    setList((l) => [...l, { id, message, kind }]);
    setTimeout(() => setList((l) => l.filter((t) => t.id !== id)), 4500);
  }, []);
  return (
    <Ctx.Provider value={push}>
      {children}
      <div className="pointer-events-none fixed bottom-6 right-6 z-50 flex max-w-sm flex-col gap-2">
        {list.map((t) => (
          <div
            key={t.id}
            className={`pointer-events-auto glass border px-4 py-3 text-sm shadow-2xl transition-opacity ${
              t.kind === "error"
                ? "border-rose-400/40 bg-rose-950/50 text-rose-100"
                : "border-emerald-400/40 bg-emerald-950/50 text-emerald-100"
            }`}
          >
            {t.message}
          </div>
        ))}
      </div>
    </Ctx.Provider>
  );
}

export function useToast() {
  return useContext(Ctx);
}
