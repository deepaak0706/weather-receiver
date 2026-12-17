import { saveLatestWeather } from './lib/weather-store.js';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Content-Type', 'text/plain');
  res.setHeader('Cache-Control', 'no-store');
  
  console.log('🔥 REQUEST RECEIVED');
  console.log('Method:', req.method);
  console.log('Headers:', JSON.stringify(req.headers));
  console.log('URL:', req.url);
  console.log('Query:', JSON.stringify(req.query));
  console.log('Body:', JSON.stringify(req.body));
  console.log('Raw Body:', req.body);
  
  if (req.method === 'OPTIONS') {
    res.setHeader('Access-Control-Allow-Methods', 'POST, GET, OPTIONS');
    return res.status(204).end();
  }

  // Ecowitt normally POSTs form data. GET is accepted for easy diagnostics.
  if (req.method === 'POST' || req.method === 'GET') {
    const data = req.method === 'POST' ? req.body : req.query;
    
    if (data && Object.keys(data).length > 0) {
      const weatherData = {
        timestamp: new Date().toISOString(),
        method: req.method,
        data: data
      };

      await saveLatestWeather(weatherData);
      console.log('✅ DATA RECEIVED AND STORED:', weatherData);
      return res.status(200).send('success');
    } else {
      console.log('⚠️ Empty data');
      return res.status(200).send('success');
    }
  }
  
  return res.status(405).send('Not allowed');
}
