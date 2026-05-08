// api/schedule.js
import { normalizeAnime } from '../src/utils/apiHelpers.js';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');

  try {
    // Try to fetch from the new source first
    const response = await fetch('https://dev.nefusoft.cloud/schedule').then(r => r.json());
    if (response && response.data) {
      const allAnime = response.data.flatMap(d =>
        (d.animeList || []).map(a => {
          const normalized = normalizeAnime(a);
          normalized.day = d.day;
          normalized.title = a.anime_name || normalized.title;
          normalized.status = 'ONGOING';
          return normalized;
        })
      );
      return res.json({ status: 200, data: allAnime });
    }

    // Fallback to the old source if needed
    const schedRes = await fetch('https://www.sankavollerei.com/anime/samehadaku/schedule').then(r => r.json());
    const days = schedRes.data?.days || [];

    const fallbackAnime = days.flatMap(d =>
      d.animeList.map(a => ({
        title: a.title,
        poster: a.poster,
        slug: a.animeId,
        genre: a.genres || null,
        type: a.type || null,
        score: a.score || null,
        day: d.day,
        estimation: a.estimation || null,
        status: 'ONGOING',
      }))
    );

    res.json({ status: 200, data: fallbackAnime });
  } catch (e) {
    res.status(500).json({ error: 'Failed to fetch schedule' });
  }
}
