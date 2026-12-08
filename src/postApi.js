// Fetch helpers for posts, likes, comments, and following (Member 2).
import { getToken } from './api';

// Send the logged-in user's token (saved by Member 1's login) with every request.
function authHeaders() {
  const token = getToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
}

async function request(path, options = {}) {
  const res = await fetch('/api' + path, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...authHeaders(), ...(options.headers || {}) },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Something went wrong');
  return data;
}

export function getPosts(params = {}) {
  // drop empty filters so we don't send ?category=
  const clean = Object.fromEntries(
    Object.entries({ scope: 'feed', ...params }).filter(([, v]) => v)
  );
  return request('/posts?' + new URLSearchParams(clean));
}

export const toggleLike = (id) => request(`/posts/${id}/like`, { method: 'POST' });
export const getComments = (id) => request(`/posts/${id}/comments`);
export const addComment = (id, text) =>
  request(`/posts/${id}/comments`, { method: 'POST', body: JSON.stringify({ text }) });

// Following (one-way): uses Member 1's user endpoints.
export const searchUsers = (q) => request('/users?' + new URLSearchParams({ q }));
export const followUser = (id) => request(`/users/${id}/friend`, { method: 'POST' });
export const unfollowUser = (id) => request(`/users/${id}/friend`, { method: 'DELETE' });
