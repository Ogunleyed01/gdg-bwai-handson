import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Play, Star, Calendar, Film } from 'lucide-react';
import { MOVIES } from '../constants';

const MovieModal = ({ movie, onClose }) => {
  if (!movie) return null;

  // Mock similar movies functionality (just pick 3 random different ones)
  const similarMovies = MOVIES.filter(m => m.id !== movie.id).slice(0, 3);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      >
        <div 
          className="absolute inset-0 bg-black/80 backdrop-blur-xl transition-opacity"
          onClick={onClose}
        />
        
        <motion.div
          initial={{ scale: 0.95, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 20 }}
          transition={{ type: "spring", duration: 0.5, bounce: 0.3 }}
          className="relative bg-[#111] border border-white/10 w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl shadow-[0_0_50px_rgba(0,0,0,0.8)]"
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 p-2.5 bg-black/50 hover:bg-white/10 backdrop-blur-md rounded-full text-white/70 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex flex-col md:flex-row h-full">
            {/* Poster Side */}
            <div className="w-full md:w-2/5 relative aspect-[2/3] md:aspect-auto md:h-full">
              <img 
                src={movie.posterUrl} 
                alt={movie.title}
                className="absolute inset-0 w-full h-full object-cover rounded-t-3xl md:rounded-l-3xl md:rounded-tr-none"
              />
              <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-[#111] via-[#111]/40 to-transparent opacity-90" />
            </div>

            {/* Content Side */}
            <div className="w-full md:w-3/5 p-6 md:p-10 space-y-6">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <span className="px-3 py-1 bg-accent/20 text-accent font-medium text-xs rounded-full border border-accent/30 tracking-wide uppercase">
                    {movie.genre}
                  </span>
                  <div className="flex items-center text-yellow-400 font-medium text-sm gap-1">
                    <Star className="w-4 h-4 fill-current" />
                    {movie.rating}
                  </div>
                </div>
                
                <h2 className="font-display text-3xl md:text-5xl font-bold text-white leading-tight mb-2">
                  {movie.title}
                </h2>
                
                <div className="flex items-center text-gray-400 text-sm gap-4 mb-6">
                  <span className="flex items-center gap-1.5 font-medium"><Calendar className="w-4 h-4"/>{movie.releaseYear}</span>
                  <span className="flex items-center gap-1.5 font-medium"><Film className="w-4 h-4"/>Feature Film</span>
                </div>
              </div>

              <p className="text-gray-300 leading-relaxed text-lg font-sans">
                {movie.description}
              </p>

              <div className="pt-6">
                <button className="w-full sm:w-auto flex items-center justify-center gap-2 bg-accent hover:bg-accent/90 text-white px-8 py-3.5 rounded-xl font-semibold transition-colors shadow-lg shadow-accent/20">
                  <Play className="w-5 h-5 fill-current" />
                  Watch Now
                </button>
              </div>

              <div className="pt-10 border-t border-white/5 mt-auto">
                <h3 className="text-sm text-gray-400 font-semibold uppercase tracking-wider mb-4">You might also like</h3>
                <div className="grid grid-cols-3 gap-3">
                  {similarMovies.map(sm => (
                    <div key={sm.id} className="cursor-pointer group relative rounded-lg overflow-hidden border border-white/5 shadow-md">
                      <div className="aspect-[2/3]">
                        <img src={sm.posterUrl} alt={sm.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 opacity-80 group-hover:opacity-100" />
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent flex items-end p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <span className="text-white text-xs font-medium truncate">{sm.title}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default MovieModal;