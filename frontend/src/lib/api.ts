const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:3001";

type RequestOptions = Omit<RequestInit, "body"> & { body?: object };

async function request<T>(path: string, options?: RequestOptions): Promise<T> {
  const { method = "GET", body, ...rest } = options ?? {};
  const res = await fetch(`${API_BASE}${path}`, {
    ...rest,
    method,
    headers: {
      "Content-Type": "application/json",
      ...(rest.headers as Record<string, string>),
    },
    ...(body !== undefined && { body: JSON.stringify(body) }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error((data as { error?: string })?.error || res.statusText);
  }
  return data as T;
}

export const api = {
  signup: (body: {
    firstName: string;
    surname: string;
    email: string;
    password: string;
    county: string;
  }) => request<{ user_id: string }>("/api/signup", { method: "POST", body }),

  login: (email: string, password: string) =>
    request<{ user_id: string }>("/api/login", {
      method: "POST",
      body: { email, password },
    }),

  getProfile: (userId: string) =>
    request<{
      user_id: string;
      name: string | null;
      email: string | null;
      dob: string | null;
      county_id: number | null;
      county_name: string | null;
    }>(`/api/users/${userId}`),

  updateProfile: (
    userId: string,
    body: {
      name?: string;
      email?: string;
      dob?: string;
      county?: string;
      password?: string;
    }
  ) =>
    request<{
      user_id: string;
      name: string | null;
      email: string | null;
      dob: string | null;
      county_id: number | null;
    }>(`/api/users/${userId}`, { method: "PUT", body }),
};
