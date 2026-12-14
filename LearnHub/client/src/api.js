// api("/courses") -> parsed JSON. Errors are thrown with the server's message.
export async function api(path, { method = "GET", body } = {}) {
  const isForm = body instanceof FormData;
  const res = await fetch(`/api${path}`, {
    method,
    headers: body && !isForm ? { "Content-Type": "application/json" } : undefined,
    body: body && !isForm ? JSON.stringify(body) : body,
  });
  const data = await res.json().catch(() => null);
  if (!res.ok || !data) {
    const error = new Error(data?.message || "Cannot reach the server. Is it running?");
    error.status = res.status;
    throw error;
  }
  return data;
}

export const formValues = (form) => Object.fromEntries(new FormData(form));
