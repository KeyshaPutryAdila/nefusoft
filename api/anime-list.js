// api/anime-list.js
import { normalizeAnime } from '../src/utils/apiHelpers.js';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');

  try {
    const response = await fetch(`https://dev.nefusoft.cloud/anime-list`).then(r => r.json());

    // The response is an object with letters as keys, e.g., { "#": [...], "A": [...], ... }
    const letters = Object.keys(response);
    const normalized = {};

    letters.forEach(letter => {
      if (Array.isArray(response[letter])) {
        normalized[letter] = response[letter].map(normalizeAnime);
      }
    });

    res.json({ status: 200, data: normalized });
  } catch (e) {
    res.status(500).json({ error: 'Failed to fetch anime list' });
  }
}
