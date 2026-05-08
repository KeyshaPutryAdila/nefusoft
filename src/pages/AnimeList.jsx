import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const AnimeList = () => {
  const navigate = useNavigate();
  const [data, setData] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [selectedLetter, setSelectedLetter] = useState('ALL');

  useEffect(() => {
    window.scrollTo(0, 0);
    let isMounted = true;
    const fetchList = async () => {
      setIsLoading(true);
      try {
        const res = await fetch('/api/anime-list').then(r => r.json());
        if (isMounted) setData(res.data || {});
      } catch (e) {
        if (isMounted) setData({});
      } finally {
        if (isMounted) setIsLoading(false);
      }
    };
    fetchList();
    return () => { isMounted = false; };
  }, []);

  const letters = Object.keys(data).sort();

  return (
    <div className="min-h-screen bg-[#0a0a0c] font-nunito selection:bg-[#F6CF80] selection:text-black pb-24 text-white">
      <Navbar />

      <div className="pt-24 max-w-7xl mx-auto px-6">
        <div className="mb-10 flex flex-col items-center">
          <h2 className="text-white font-black uppercase text-2xl tracking-tighter italic">Daftar Anime</h2>
          <div className="w-12 h-1 bg-[#F6CF80] mt-2 rounded-full"></div>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-10">
          <button
            onClick={() => setSelectedLetter('ALL')}
            className={`px-4 py-2 rounded-xl text-xs font-black transition-all ${selectedLetter === 'ALL' ? 'bg-[#F6CF80] text-black shadow-lg shadow-[#F6CF80]/20' : 'bg-white/5 text-white/40 hover:bg-white/10'}`}
          >
            ALL
          </button>
          {letters.map(letter => (
            <button
              key={letter}
              onClick={() => setSelectedLetter(letter)}
              className={`w-10 h-10 flex items-center justify-center rounded-xl text-xs font-black transition-all ${selectedLetter === letter ? 'bg-[#F6CF80] text-black shadow-lg shadow-[#F6CF80]/20' : 'bg-white/5 text-white/40 hover:bg-white/10'}`}
            >
              {letter}
            </button>
          ))}
        </div>

        {isLoading ? (
          <div className="flex justify-center py-20">
             <div className="w-8 h-8 border-4 border-[#F6CF80]/20 border-t-[#F6CF80] rounded-full animate-spin"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
            {letters.filter(l => selectedLetter === 'ALL' || selectedLetter === l).map(letter => (
              <div key={letter} className="flex flex-col">
                <div className="flex items-center gap-4 mb-6">
                  <span className="text-4xl font-black text-[#F6CF80]/20">{letter}</span>
                  <div className="h-px flex-1 bg-white/5"></div>
                </div>
                <div className="flex flex-col gap-3">
                  {data[letter].map(anime => (
                    <div
                      key={anime.id}
                      onClick={() => navigate(`/anime/${anime.slug}`)}
                      className="group cursor-pointer flex items-center gap-4 p-2 rounded-xl hover:bg-white/5 transition-all active:scale-[0.98]"
                    >
                      <div className="w-12 aspect-[3/4.5] overflow-hidden rounded-md bg-[#16161a] shrink-0 shadow-lg">
                        <img src={anime.poster} referrerPolicy="no-referrer" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                      </div>
                      <span className="text-sm font-bold text-white/70 group-hover:text-[#F6CF80] transition-colors line-clamp-1">{anime.title}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
};

export default AnimeList;
