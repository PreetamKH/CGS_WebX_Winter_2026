export async function fetchJson<T>(
  url: string,
  signal?: AbortSignal
): Promise<T> {
  const res = await fetch(url, { signal });
  if (!res.ok) {
    throw new Error("Request failed (status " + res.status + ")");
  }
  return (await res.json()) as T;
}