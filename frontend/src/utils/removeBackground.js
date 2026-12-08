import { API_URL, apiFetch } from '../api';

/**
 * Calls the backend proxy so the Bria API token stays on the server.
 */
export async function removeBackgroundRMBG3(imageUrl) {
  if (!imageUrl) return null;

  const res = await apiFetch(`${API_URL}/remove-background`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ image: imageUrl }),
  });
  if (!res.ok) return null;
  const data = await res.json();
  return data?.success && data?.imageUrl ? data.imageUrl : null;
}
