// api/episode.js
import { normalizeEpisode } from '../src/utils/apiHelpers.js';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  const { url, reso = '720p' } = req.query;

  if (!url) {
    return res.status(400).json({ error: 'URL parameter is required' });
  }

  const targetUrl = url.endsWith('/') ? url : `${url}/`;

  try {
    const response = await fetch(`https://dev.nefusoft.cloud/episode?url=${encodeURIComponent(targetUrl)}&reso=${reso}`).then(r => r.json());
    const data = response.data?.[0];

    if (!data) {
      return res.status(404).json({ error: 'Episode not found' });
    }

    const normalized = normalizeEpisode(data);
    res.json({ status: 200, data: normalized });
  } catch (e) {
    res.status(500).json({ error: 'Failed to fetch episode data' });
  }
}
