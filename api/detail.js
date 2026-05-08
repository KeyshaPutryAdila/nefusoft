// api/detail.js
import { normalizeAnime, normalizeEpisodeList } from '../src/utils/apiHelpers.js';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  const { url } = req.query;

  if (!url) {
    return res.status(400).json({ error: 'URL parameter is required' });
  }

  // Ensure url has trailing slash if it doesn't, but the API seems to use it with slashes
  const targetUrl = url.endsWith('/') ? url : `${url}/`;

  try {
    const response = await fetch(`https://dev.nefusoft.cloud/detail?url=${encodeURIComponent(targetUrl)}`).then(r => r.json());
    const data = response.data?.[0];

    if (!data) {
      return res.status(404).json({ error: 'Anime not found' });
    }

    const normalized = normalizeAnime(data);
    normalized.episode_list = normalizeEpisodeList(data.chapter);

    res.json({ status: 200, data: normalized });
  } catch (e) {
    res.status(500).json({ error: 'Failed to fetch anime details' });
  }
}
