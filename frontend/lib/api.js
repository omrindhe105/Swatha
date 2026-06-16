const API_URL =
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export function getToken() {
  if (typeof window === 'undefined') return '';
  return localStorage.getItem('swastha_token') || '';
}

export function setAuth(token) {
  if (typeof window === 'undefined') return;
  if (token) localStorage.setItem('swastha_token', token);
}

export function logout() {
  if (typeof window === 'undefined') return;

  localStorage.removeItem('swastha_token');

  if (window.location.pathname !== '/login') {
    window.location.href = '/login';
  }
}

export async function api(path, options = {}) {
  const token = getToken();
  const isFormData = options.body instanceof FormData;

  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {}),
    },
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(data.message || 'Something went wrong');
  }

  return data;
}

export async function getProfile() {
  const token = getToken();

  if (!token) return null;

  try {
    const data = await api('/profile');
    console.log(data);
    return data.profile || null;
  } catch {
    return null;
  }
}