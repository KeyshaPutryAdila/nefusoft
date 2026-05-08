export const normalizeAnime = (item, source = 'primary') => {
  if (source === 'nefusoft') {
    return {
      id: item.id,
      title: item.judul || item.anime_name || '',
      poster: item.cover || '',
      slug: (item.url || item.link || '').replace(/\/$/, ''),
      synopsis: item.sinopsis || '',
      genres: item.genre || [],
      score: item.score || item.rating || '',
      status: item.status || '',
      type: item.type || '',
      aired_start: item.rilis || item.published || '',
      total_episode: item.total_episode || '',
      last_update: item.lastup || '',
      source: 'nefusoft',
      chapter: item.chapter || []
    };
  }
  return {
    ...item,
    source: 'primary'
  };
};

export const mergeAndDeduplicate = (list1, list2) => {
  const map = new Map();

  list1.forEach(item => {
    const normalized = normalizeAnime(item, 'primary');
    map.set(normalized.slug || normalized.title, normalized);
  });

  list2.forEach(item => {
    const normalized = normalizeAnime(item, 'nefusoft');
    const key = normalized.slug || normalized.title;
    if (!map.has(key)) {
      map.set(key, normalized);
    }
  });

  return Array.from(map.values());
};
