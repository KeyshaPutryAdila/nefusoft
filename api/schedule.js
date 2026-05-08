// api/schedule.js
export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');

  try {
    const schedRes = await fetch('https://www.sankavollerei.com/anime/samehadaku/schedule').then(r => r.json());
    const days = schedRes.data?.days || [];

    // Flatten semua hari jadi satu list, tambahin field day
    const primaryAnime = days.flatMap(d =>
      d.animeList.map(a => ({
        title: a.title,
        poster: a.poster,
        slug: a.animeId,         // pakai animeId sebagai slug
        genre: a.genres || null,
        type: a.type || null,
        score: a.score || null,
        day: d.day,              // hari tayang
        estimation: a.estimation || null,
        status: 'ONGOING',
      }))
    );

    // Integrate Nefusoft schedule
    try {
      const nefuSchedRes = await fetch('https://dev.nefusoft.cloud/schedule').then(r => r.json());
      const nefuDays = nefuSchedRes.data || [];
      const nefuAnime = nefuDays.flatMap(d =>
        (d.animeList || []).map(a => ({
          title: a.anime_name,
          poster: a.cover,
          slug: (a.link || '').replace(/\/$/, ''),
          day: d.day,
          status: 'ONGOING',
          source: 'nefusoft'
        }))
      );

      // Merge: priority to primary
      const map = new Map();
      primaryAnime.forEach(a => map.set(a.slug || a.title, a));
      nefuAnime.forEach(a => {
        const key = a.slug || a.title;
        if (!map.has(key)) {
          map.set(key, a);
        }
      });

      res.json({ status: 200, data: Array.from(map.values()) });
    } catch (nefuError) {
      // Fallback if Nefusoft fails
      res.json({ status: 200, data: primaryAnime });
    }
  } catch (e) {
    res.status(500).json({ error: 'Failed to fetch schedule' });
  }
}
