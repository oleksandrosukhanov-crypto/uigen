import React from 'react';
import { Sparkles } from 'lucide-react';

export default function AperolSpritzCard() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-orange-100 via-amber-50 to-orange-50 p-4">
      <div className="w-full max-w-sm bg-gradient-to-b from-orange-100 via-orange-50 to-amber-50 rounded-xl shadow-2xl overflow-hidden border border-orange-300/60 backdrop-blur-sm">
        {/* Header with bright gradient accent */}
        <div className="h-32 bg-gradient-to-r from-orange-400 via-orange-300 to-amber-300 relative overflow-hidden">
          <div className="absolute inset-0 opacity-40">
            <div className="absolute top-2 right-4 w-24 h-24 bg-white rounded-full blur-2xl"></div>
          </div>
          <div className="relative h-full flex items-center justify-center">
            <Sparkles className="w-16 h-16 text-white drop-shadow-lg" />
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          <div>
            <h2 className="text-3xl font-bold text-orange-900 mb-2">Aperol Spritz</h2>
            <p className="text-orange-700/90 text-sm leading-relaxed">
              A light and bubbly Italian classic—crisp Prosecco meets the distinctive bitter-sweet notes of Aperol, finished with a splash of soda and a vibrant orange slice
            </p>
          </div>

          {/* Divider */}
          <div className="flex items-center gap-3">
            <div className="flex-1 h-px bg-gradient-to-r from-orange-400/50 to-transparent"></div>
            <span className="text-xs uppercase tracking-widest text-orange-600/70">Italiano</span>
            <div className="flex-1 h-px bg-gradient-to-l from-orange-400/50 to-transparent"></div>
          </div>

          {/* Details grid */}
          <div className="grid grid-cols-2 gap-4 py-2">
            <div className="bg-white/50 rounded-lg p-3 border border-orange-300/40">
              <p className="text-orange-600/80 text-xs uppercase tracking-wider mb-1">Ingredients</p>
              <p className="text-orange-900 text-sm font-medium">Aperol, Prosecco, Soda</p>
            </div>
            <div className="bg-white/50 rounded-lg p-3 border border-orange-300/40">
              <p className="text-orange-600/80 text-xs uppercase tracking-wider mb-1">Garnish</p>
              <p className="text-orange-900 text-sm font-medium">Orange Slice</p>
            </div>
          </div>

          {/* Price section */}
          <div className="pt-4 border-t border-orange-300/40 flex items-center justify-between">
            <span className="text-orange-600/80 text-sm uppercase tracking-widest">Price</span>
            <div className="text-right">
              <p className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600">
                €10
              </p>
            </div>
          </div>

          {/* CTA Button */}
          <button className="w-full mt-4 bg-gradient-to-r from-orange-400 to-orange-500 hover:from-orange-300 hover:to-orange-400 text-white font-semibold py-3 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg uppercase tracking-wider text-sm">
            Order Now
          </button>
        </div>

        {/* Decorative footer accent */}
        <div className="h-1 bg-gradient-to-r from-orange-400 via-amber-300 to-orange-400"></div>
      </div>
    </div>
  );
}
