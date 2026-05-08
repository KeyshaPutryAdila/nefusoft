// api/latest.js
import { normalizeAnime } from '../src/utils/apiHelpers.js';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  const { page = 1 } = req.query;

  try {
    const response = await fetch(`https://dev.nefusoft.cloud/latest?page=${page}`).then(r => r.json());
    const data = Array.isArray(response) ? response : [];
    const normalized = data.map(normalizeAnime);
    res.json({ status: 200, data: normalized });
  } catch (e) {
    res.status(500).json({ error: 'Failed to fetch latest anime' });
  }
}
