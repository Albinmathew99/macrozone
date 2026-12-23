const API_URL = import.meta.env.VITE_API_URL;

export async function sendAuth(path, email, password, fullName) {
  let response;
  try {
    response = await fetch(`${API_URL}/api/auth/${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password, fullName }),
    });
  } catch {
    throw new Error('Cannot reach the server.');
  }

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const details = data.errors ? Object.values(data.errors).flat().join(' ') : '';
    throw new Error(details || data.detail || 'Request failed.');
  }
  return data;
}