import React from 'react';
import { Play, Plus } from 'lucide-react';

const Hero = ({ featured }) => {
  if (!featured) return null;

  return (
    <div className="relative w-full h-[60vh] md:h-[75vh] flex items-center justify-center overflow-hidden">
      {/* Background Image with Gradient Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${featured.posterUrl})` }}
      />
      <div className="absolute inset-0 z-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
      <div className="absolute inset-0 z-0 bg-gradient-to-r from-background via-background/30 to-transparent" />

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl px-4 md:px-8 space-y-6">
        <div className="inline-block px-3 py-1 bg-accent/20 backdrop-blur-md border border-accent/30 text-accent font-semibold text-sm rounded-full mb-2">
          Featured
        </div>
        <h1 className="font-display text-5xl md:text-7xl font-bold tracking-tight text-white max-w-3xl leading-tight">
          {featured.title}
        </h1>
        <p className="font-sans text-gray-300 max-w-2xl text-lg md:text-xl leading-relaxed">
          {featured.description}
        </p>
        
        <div className="flex items-center gap-4 pt-4">
          <button className="flex items-center gap-2 bg-accent hover:bg-accent/90 text-white px-6 py-3 rounded-xl font-medium transition-colors">
            <Play className="w-5 h-5 fill-current" />
            Watch Trailer
          </button>
          <button className="flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white px-6 py-3 rounded-xl font-medium transition-colors border border-white/10">
            <Plus className="w-5 h-5" />
            Add to List
          </button>
        </div>
      </div>
    </div>
  );
};

export default Hero;