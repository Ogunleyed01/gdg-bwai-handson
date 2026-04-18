import React from 'react';
import { Star } from 'lucide-react';
import { motion } from 'framer-motion';

const MovieCard = ({ movie, onClick }) => {
  return (
    <motion.div 
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="group relative cursor-pointer overflow-hidden rounded-2xl bg-gray-900 shadow-xl border border-white/5"
      onClick={() => onClick(movie)}
    >
      <div className="aspect-[2/3] w-full relative">
        <img 
          src={movie.posterUrl} 
          alt={movie.title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
          <h3 className="text-white font-display font-bold text-lg leading-tight mb-1 truncate">
            {movie.title}
          </h3>
          <div className="flex items-center justify-between text-sm text-gray-300">
            <span className="flex items-center gap-1 text-yellow-400 font-medium bg-black/50 px-2 py-0.5 rounded-md backdrop-blur-sm">
              <Star className="w-3.5 h-3.5 fill-current" />
              {movie.rating}
            </span>
            <span className="font-sans font-medium">{movie.releaseYear}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default MovieCard;