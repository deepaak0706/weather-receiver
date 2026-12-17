const KEY = 'weather-receiver:latest';

// This fallback is useful during local development, but Vercel KV is required
// in production because serverless function memory is not shared or durable.
let memoryFallback = null;

function hasKvConfig() {
  return Boolean(process.env.KV_REST_API_URL && process.env.KV_REST_API_TOKEN);
}

async function kvRequest(path, options = {}) {
  const response = await fetch(`${process.env.KV_REST_API_URL}${path}`, {
    ...options,
    headers: {
      Authorization: `Bearer ${process.env.KV_REST_API_TOKEN}`,
      ...options.headers,
    },
  });

  if (!response.ok) {
    throw new Error(`Vercel KV request failed: ${response.status}`);
  }

  return response.json();
}

export async function saveLatestWeather(weather) {
  memoryFallback = weather;

  if (!hasKvConfig()) return;

  await kvRequest(`/set/${encodeURIComponent(KEY)}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(weather),
  });
}

export async function getLatestWeather() {
  if (!hasKvConfig()) return memoryFallback;

  const result = await kvRequest(`/get/${encodeURIComponent(KEY)}`);
  if (!result.result) return null;

  return typeof result.result === 'string' ? JSON.parse(result.result) : result.result;
}
