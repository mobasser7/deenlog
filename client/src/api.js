
const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3000';

export async function request(path, { method = 'GET', body } = {}) {

  const hasBody = body !== undefined;

  const response = await fetch(`${API_URL}${path}`, {

    method,
    headers: hasBody ? { 'Content-Type': 'application/json' } : {},
    body: hasBody ? JSON.stringify(body) : undefined,
    credentials: 'include',

  });

  // The API answers with JSON, but fall back to {} if the body is not JSON.
  const data = await response.json().catch(() => ({}));

  // fetch only rejects on network failures, so HTTP errors are checked here.
  if (!response.ok) {
    throw new Error(data.error || 'Something went wrong');
  }

  return data;

}

export const getMe = () => request('/auth/me');

export const login = (email, password) => request('/auth/login', { method: 'POST', body: { email, password } });

export const register = (email, password, displayName) => request('/auth/register', { method: 'POST', body: { email, password, displayName } });

export const logout = () => request('/auth/logout', { method: 'POST' });

export const getEntries = () => request('/entries');

export function saveCheckin(entry) {

    const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  
    return request('/checkin', {
      method: 'POST',
      body: { ...entry, timezone },
    });
    
  }

export const setLike = (liked) => request('/auth/me/like', { method: 'PUT', body: { liked } });

// Public: the total number of likes, { count }.
export const getLikeCount = () => request('/stats/likes');

export const updateName = (displayName) => request('/auth/me', { method: 'PATCH', body: { displayName } });

