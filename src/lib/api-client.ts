/**
 * Tiny fetch wrapper for our own API routes.
 * Returns `data` on success, or throws an ApiClientError with the server's error code.
 */
export class ApiClientError extends Error {
  constructor(
    public code: string,
    message: string,
  ) {
    super(message);
  }
}

export async function apiFetch<T>(path: string, init?: RequestInit): Promise<T> {
  let res: Response;
  try {
    res = await fetch(path, {
      ...init,
      headers: { "Content-Type": "application/json", ...init?.headers },
    });
  } catch {
    throw new ApiClientError("network", "Network error");
  }

  const body = (await res.json().catch(() => null)) as { data?: T; error?: { code: string; message: string } } | null;
  if (!res.ok || !body || body.error) {
    throw new ApiClientError(body?.error?.code ?? "server_error", body?.error?.message ?? res.statusText);
  }
  return body.data as T;
}
