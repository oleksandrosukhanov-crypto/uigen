import React from 'react';
import { Wine } from 'lucide-react';

export default function CocktailCard() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-900 via-amber-900 to-slate-950 p-4">
      <div className="w-full max-w-sm bg-gradient-to-b from-amber-950 via-orange-950 to-red-950 rounded-xl shadow-2xl overflow-hidden border border-amber-700/50 backdrop-blur-sm">
        {/* Header with gradient accent */}
        <div className="h-32 bg-gradient-to-r from-orange-600 via-amber-500 to-orange-700 relative overflow-hidden">
          <div className="absolute inset-0 opacity-30">
            <div className="absolute top-2 right-4 w-24 h-24 bg-white rounded-full blur-2xl"></div>
          </div>
          <div className="relative h-full flex items-center justify-center">
            <Wine className="w-16 h-16 text-white drop-shadow-lg" />
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          <div>
            <h2 className="text-3xl font-bold text-amber-50 mb-2">Negroni</h2>
            <p className="text-amber-200/80 text-sm leading-relaxed">
              Perfectly balanced trio of gin, vermouth, and Campari, adorned with a fresh orange peel that releases its citrus oils into every sip
            </p>
          </div>

          {/* Divider */}
          <div className="flex items-center gap-3">
            <div className="flex-1 h-px bg-gradient-to-r from-orange-600/50 to-transparent"></div>
            <span className="text-xs uppercase tracking-widest text-amber-300/60">Classico</span>
            <div className="flex-1 h-px bg-gradient-to-l from-orange-600/50 to-transparent"></div>
          </div>

          {/* Details grid */}
          <div className="grid grid-cols-2 gap-4 py-2">
            <div className="bg-black/30 rounded-lg p-3 border border-amber-700/30">
              <p className="text-amber-300/70 text-xs uppercase tracking-wider mb-1">Ingredients</p>
              <p className="text-amber-50 text-sm font-medium">Gin, Vermouth, Campari</p>
            </div>
            <div className="bg-black/30 rounded-lg p-3 border border-amber-700/30">
              <p className="text-amber-300/70 text-xs uppercase tracking-wider mb-1">Garnish</p>
              <p className="text-amber-50 text-sm font-medium">Orange Peel</p>
            </div>
          </div>

          {/* Price section */}
          <div className="pt-4 border-t border-amber-700/30 flex items-center justify-between">
            <span className="text-amber-300/70 text-sm uppercase tracking-widest">Price</span>
            <div className="text-right">
              <p className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-amber-300 to-orange-500">
                €12
              </p>
            </div>
          </div>

          {/* CTA Button */}
          <button className="w-full mt-4 bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-500 hover:to-orange-600 text-white font-semibold py-3 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg uppercase tracking-wider text-sm">
            Order Now
          </button>
        </div>

        {/* Decorative footer accent */}
        <div className="h-1 bg-gradient-to-r from-orange-600 via-amber-500 to-orange-700"></div>
      </div>
    </div>
  );
}
