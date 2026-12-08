const BRIA_ENDPOINT = 'https://engine.prod.bria-api.com/v2/image/edit/remove_background';

/**
 * Calls Bria's RMBG3 background-removal endpoint directly (if VITE_BRIA_API_TOKEN
 * is configured) or via the backend /remove-background proxy.
 */
export async function removeBackgroundRMBG3(imageUrl) {
  if (!imageUrl) return null;

  const briaToken = import.meta.env.VITE_BRIA_API_TOKEN;
  const apiUrl = import.meta.env.VITE_API_URL;

  if (briaToken) {
    const res = await fetch(BRIA_ENDPOINT, {
      method: 'POST',
      headers: {
        api_token: briaToken,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        image: imageUrl,
        model: 'RMBG3',
      }),
    });
    if (!res.ok) return null;
    const data = await res.json();
    return data?.result?.image_url || data?.result_url || data?.image_url || null;
  }

  if (apiUrl) {
    const res = await fetch(`${apiUrl}/remove-background`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ image: imageUrl }),
    });
    if (!res.ok) return null;
    const data = await res.json();
    return data?.success && data?.imageUrl ? data.imageUrl : null;
  }

  return null;
}
