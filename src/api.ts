// ЛР 7: единая функция запросов через fetch.
const token = () => localStorage.getItem("token");

export async function api<T>(path: string, init?: RequestInit): Promise<T> {
  const headers: HeadersInit = {
    "Content-Type": "application/json",
    ...(init?.headers || {}),
  };
  const t = token();
  if (t) (headers as Record<string, string>)["Authorization"] = `Bearer ${t}`;
  const res = await fetch(path, { ...init, headers });
  if (res.status === 204) return undefined as T;
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error((data as { error?: string }).error || res.statusText);
  return data as T;
}
