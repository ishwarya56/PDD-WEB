export const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';

export async function fetcher(endpoint: string, options: RequestInit = {}) {
  const response = await fetch(`${apiBase}${endpoint}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers
    },
    credentials: 'include',
    ...options
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'Unknown API error' }));
    throw new Error(error.message || 'API request failed');
  }
  return response.json();
}
