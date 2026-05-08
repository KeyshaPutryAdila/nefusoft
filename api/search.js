// api/search.js
import { normalizeAnime } from '../src/utils/apiHelpers.js';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  const { q } = req.query;

  if (!q) {
    return res.status(400).json({ error: 'Query parameter q is required' });
  }

  try {
    const response = await fetch(`https://dev.nefusoft.cloud/search?q=${encodeURIComponent(q)}`).then(r => r.json());
    // The search response has a structure: { data: [{ result: [...] }] }
    const results = response.data?.[0]?.result || [];
    const normalized = results.map(normalizeAnime);
    res.json({ status: 200, data: normalized });
  } catch (e) {
    res.status(500).json({ error: 'Failed to search anime' });
  }
}
