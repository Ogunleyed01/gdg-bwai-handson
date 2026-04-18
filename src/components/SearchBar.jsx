import React from 'react';
import { Search } from 'lucide-react';

const SearchBar = ({ searchQuery, setSearchQuery }) => {
  return (
    <div className="relative w-full max-w-md mx-auto group">
      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
        <Search className="w-5 h-5 text-gray-400 group-focus-within:text-accent transition-colors" />
      </div>
      <input
        type="text"
        placeholder="Search for a movie..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="w-full bg-white/5 backdrop-blur-md border border-white/10 hover:border-white/20 focus:border-accent/50 focus:bg-white/10 text-white rounded-full py-3.5 pl-12 pr-6 outline-none transition-all duration-300 font-sans shadow-[0_0_15px_rgba(255,255,255,0.05)] focus:shadow-[0_0_20px_rgba(79,70,229,0.2)]"
      />
    </div>
  );
};

export default SearchBar;