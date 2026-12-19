import React, { useState, useMemo } from 'react';
import { 
  BookOpen, 
  Search, 
  ExternalLink, 
  ShieldAlert, 
  AlertTriangle, 
  Filter, 
  ChevronRight,
  ListOrdered
} from 'lucide-react';
import { CANCEL_DIRECTORY } from '../data/cancelDirectory';

export default function DirectorySearch({ onShieldService }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = useMemo(() => {
    const cats = new Set(CANCEL_DIRECTORY.map(item => item.category));
    return ['All', ...Array.from(cats)];
  }, []);

  const filteredDirectory = useMemo(() => {
    return CANCEL_DIRECTORY.filter(item => {
      const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
      const q = searchQuery.toLowerCase().trim();
      if (!q) return matchesCategory;

      const matchesName = item.name.toLowerCase().includes(q);
      const matchesAliases = item.aliases.some(a => a.toLowerCase().includes(q));
      const matchesNotes = item.darkPatternNotes.toLowerCase().includes(q);

      return matchesCategory && (matchesName || matchesAliases || matchesNotes);
    });
  }, [searchQuery, selectedCategory]);

  return (
    <div className="space-y-6">
      {/* Header Info */}
      <div className="rounded-2xl bg-gradient-to-br from-dark-900 to-slate-900 border border-slate-800 p-5 sm:p-6 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold text-red-400 uppercase tracking-wider">
          <BookOpen className="w-4 h-4" />
          <span>The Guillotine Directory</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-black text-white">
          Direct Cancellation Links for 50+ Predatory Subscriptions
        </h2>
        <p className="text-xs sm:text-sm text-slate-300">
          Skip 5 confusing marketing retention screens. Click straight to the hidden cancellation settings with step-by-step dark pattern cheat sheets.
        </p>
      </div>

      {/* Search and Category Filters */}
      <div className="space-y-3">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search service (e.g. Adobe, Amazon Prime, Spotify, Chegg, Canva)..."
            className="w-full rounded-xl bg-dark-950 border border-slate-800 pl-10 pr-4 py-2.5 text-xs sm:text-sm text-slate-200 placeholder-slate-500 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
          />
        </div>

        {/* Categories Bar */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 custom-scrollbar text-xs">
          <Filter className="w-3.5 h-3.5 text-slate-500 shrink-0 ml-1" />
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1 rounded-lg shrink-0 font-medium transition ${
                selectedCategory === cat
                  ? 'bg-emerald-500 text-dark-950 font-bold'
                  : 'bg-dark-900 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between text-xs text-slate-400 px-1">
        <span>Showing {filteredDirectory.length} verified cancellation routes</span>
      </div>

      {/* Directory Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredDirectory.map((service) => (
          <div
            key={service.id}
            className="rounded-2xl bg-dark-900/90 border border-slate-800 hover:border-slate-700 p-5 space-y-4 shadow-lg transition-all"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-[10px] font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                  {service.category}
                </span>
                <h3 className="text-base font-extrabold text-white mt-1">
                  {service.name}
                </h3>
              </div>

              <div className="text-right shrink-0">
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-red-950/80 border border-red-500/30 text-red-400 block">
                  Trap: {service.darkPatternRating}
                </span>
                <span className="text-[11px] text-slate-400 mt-1 block">
                  ~{service.currency}{service.defaultPrice.toLocaleString('en-IN')}/{service.interval}
                </span>
              </div>
            </div>

            {/* Dark Pattern Warnings */}
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800/80 space-y-1 text-xs">
              <div className="flex items-center gap-1.5 text-amber-400 font-bold text-[11px]">
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>Known Dark Patterns:</span>
              </div>
              <p className="text-slate-300 text-[11px] leading-relaxed">
                {service.darkPatternNotes}
              </p>
            </div>

            {/* Step-by-Step Instructions */}
            <div className="space-y-1.5">
              <span className="text-[11px] font-bold text-slate-400 flex items-center gap-1">
                <ListOrdered className="w-3.5 h-3.5 text-emerald-400" />
                <span>Bypass Recipe:</span>
              </span>
              <ol className="space-y-1 text-[11px] text-slate-300 list-decimal pl-4">
                {service.steps.map((step, idx) => (
                  <li key={idx} className="leading-snug">
                    {step}
                  </li>
                ))}
              </ol>
            </div>

            {/* Actions */}
            <div className="pt-2 border-t border-slate-800 flex items-center justify-between gap-2">
              <a
                href={service.directCancelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs shadow-md transition"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Go to Direct Cancel Page</span>
              </a>

              <button
                onClick={() => onShieldService(service)}
                className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-emerald-400 font-semibold text-xs border border-slate-700 transition"
                title="Create a Calendar Kill Switch for this service"
              >
                <ShieldAlert className="w-3.5 h-3.5" />
                <span>Shield It</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
