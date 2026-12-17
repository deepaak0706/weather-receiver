import { getLatestWeather } from '../lib/weather-store.js';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Cache-Control', 'no-store, max-age=0');
  
  if (req.method === 'GET') {
    const latestData = await getLatestWeather();
    return res.status(200).json({
      message: latestData ? 'Latest weather data' : 'No data received yet',
      latestData,
      timestamp: new Date().toISOString(),
    });
  }
  
  return res.status(405).json({ error: 'Method not allowed' });
}
