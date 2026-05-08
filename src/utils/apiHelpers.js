/**
 * Normalizes anime data from dev.nefusoft.cloud to the application's internal format.
 * @param {Object} anime - The raw anime data from the API.
 * @returns {Object} - Normalized anime data.
 */
export const normalizeAnime = (anime) => {
  if (!anime) return null;

  // dev.nefusoft.cloud uses 'url' for the slug, often with a trailing slash.
  const slug = anime.url ? anime.url.replace(/\/$/, '') : anime.slug || '';

  return {
    id: anime.id || slug,
    slug: slug,
    title: anime.judul || anime.title || '',
    poster: anime.cover || anime.poster || '',
    synopsis: anime.sinopsis || anime.synopsis || '',
    genres: anime.genre || anime.genres || [],
    type: anime.type || '',
    status: anime.status || '',
    aired_start: anime.rilis || anime.aired_start || '',
    studio: anime.studio || '',
    score: anime.score || anime.rating || '',
    total_episodes: anime.total_episode || 0,
    // Extract year from rilis string like "Oct 2, 2020" or "Feb 25, 2022"
    year: anime.rilis ? (anime.rilis.match(/\d{4}/)?.[0] || null) : null,
    source: 'nefusoft_cloud'
  };
};

/**
 * Normalizes episode data from dev.nefusoft.cloud to the application's internal format.
 * @param {Object} ep - The raw episode data from the API.
 * @returns {Object} - Normalized episode data.
 */
export const normalizeEpisode = (ep) => {
  if (!ep) return null;

  const streamLinks = (ep.stream || []).map(s => ({
    server: s.reso || 'Server',
    url: s.link,
    id: s.id,
    provide: s.provide
  }));

  return {
    id: ep.episode_id || '',
    server: streamLinks,
    resolutions: ep.reso || []
  };
};

/**
 * Normalizes chapter/episode list from anime detail.
 * @param {Array} chapters - The raw chapter data from detail API.
 * @returns {Array} - Normalized episode list.
 */
export const normalizeEpisodeList = (chapters) => {
  if (!Array.isArray(chapters)) return [];

  return chapters.map(ch => {
    const slug = ch.url ? ch.url.replace(/\/$/, '') : '';
    const indexMatch = ch.ch ? ch.ch.match(/^(\d+)/) : null;
    const index = indexMatch ? parseInt(indexMatch[1]) : 0;

    return {
      id: slug,
      slug: slug,
      index: index,
      title: ch.ch || '',
      date: ch.date || ''
    };
  }).reverse(); // The API usually returns newest first, we might want oldest first
};
