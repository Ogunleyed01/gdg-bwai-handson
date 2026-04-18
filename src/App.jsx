import React, { useState, useMemo } from "react";
import Hero from "./components/Hero";
import MovieCard from "./components/MovieCard";
import SearchBar from "./components/SearchBar";
import FilterTabs from "./components/FilterTabs";
import MovieModal from "./components/MovieModal";
import { MOVIES } from "./constants";
import { Film } from "lucide-react";

function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("All");
  const [selectedMovie, setSelectedMovie] = useState(null);

  // Filter Logic
  const filteredMovies = useMemo(() => {
    return MOVIES.filter((movie) => {
      const matchSearch = movie.title.toLowerCase().includes(searchQuery.toLowerCase());
      const matchGenre = selectedGenre === "All" || movie.genre === selectedGenre;
      return matchSearch && matchGenre;
    });
  }, [searchQuery, selectedGenre]);

  const featuredMovie = MOVIES[0];

  return (
    <div className="min-h-screen bg-background text-gray-100 font-sans selection:bg-accent/30 selection:text-white">
      {/* Navigation */}
      <nav className="fixed w-full z-40 top-0 border-b border-white/5 bg-background/50 backdrop-blur-xl transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 sm:h-20 flex items-center justify-between">
          <div className="flex items-center gap-2 group cursor-pointer hover:opacity-80 transition-opacity">
            <div className="w-10 h-10 bg-accent rounded-xl flex items-center justify-center shadow-lg shadow-accent/20 group-hover:shadow-accent/40 transition-shadow">
              <Film className="w-5 h-5 text-white" />
            </div>
            <span className="font-display font-bold text-xl sm:text-2xl tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">
              MiniCine
            </span>
          </div>
          
          <div className="w-full max-w-sm hidden md:block">
            <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
          </div>

          <div className="flex items-center gap-4">
            <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-accent to-purple-500 p-[2px] cursor-pointer hover:scale-105 transition-transform">
              <div className="w-full h-full rounded-full bg-background border border-white/10 flex items-center justify-center overflow-hidden">
                <img src="https://ui-avatars.com/api/?name=User&background=random" alt="User" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </nav>

      <main className="pb-24 pt-16 sm:pt-20">
        {!searchQuery && selectedGenre === "All" && (
          <Hero featured={featuredMovie} />
        )}

        <div className="max-w-7xl mx-auto px-4 md:px-8 mt-12 sm:mt-16">
          <div className="md:hidden mb-6">
            <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <h2 className="font-display text-3xl font-bold text-white tracking-tight">
              {searchQuery ? "Search Results" : "Trending Now"}
            </h2>
            <FilterTabs selectedGenre={selectedGenre} setSelectedGenre={setSelectedGenre} />
          </div>

          {filteredMovies.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6 lg:gap-8">
              {filteredMovies.map((movie) => (
                <MovieCard 
                  key={movie.id} 
                  movie={movie} 
                  onClick={() => setSelectedMovie(movie)} 
                />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-24 text-center">
              {/* Empty State */}
              <div className="w-24 h-24 bg-white/5 rounded-3xl flex items-center justify-center mb-6 border border-white/10 shadow-2xl">
                <Film className="w-10 h-10 text-gray-500" />
              </div>
              <h3 className="text-2xl font-display font-bold text-white mb-2">No movies found</h3>
              <p className="text-gray-400 max-w-md mx-auto text-lg">
                We couldn't find any movies matching "{searchQuery}" in the {selectedGenre} genre. Try adjusting your search or filters.
              </p>
              <button 
                onClick={() => { setSearchQuery(""); setSelectedGenre("All"); }}
                className="mt-8 px-8 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full font-medium transition-colors text-white"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </main>

      {selectedMovie && (
        <MovieModal movie={selectedMovie} onClose={() => setSelectedMovie(null)} />
      )}
    </div>
  );
}

export default App;
