import React from 'react';
import { GENRES } from '../constants';

const FilterTabs = ({ selectedGenre, setSelectedGenre }) => {
  return (
    <div className="flex flex-wrap gap-2 justify-center py-8">
      {GENRES.map((genre) => (
        <button
          key={genre}
          className={`px-5 py-2 rounded-full font-medium transition-all duration-300 backdrop-blur-md ${
            selectedGenre === genre
              ? 'bg-accent shadow-[0_0_15px_rgba(79,70,229,0.5)] text-white'
              : 'bg-white/5 border border-white/10 hover:bg-white/10 text-gray-400 hover:text-white hover:border-white/20'
          }`}
          onClick={() => setSelectedGenre(genre)}
        >
          {genre}
        </button>
      ))}
    </div>
  );
};

export default FilterTabs;