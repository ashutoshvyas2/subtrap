import React from 'react';
import { Shield, Vault, BookOpen, Sparkles, IndianRupee, TrendingUp } from 'lucide-react';

export default function Header({ activeTab, setActiveTab, activeTrialsCount, totalSaved }) {
  return (
    <header className="border-b border-slate-800 bg-dark-900/80 backdrop-blur-md sticky top-0 z-30 px-4 py-3 sm:px-6">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 to-emerald-400 flex items-center justify-center shadow-lg shadow-brand-500/20">
              <Shield className="w-6 h-6 text-dark-950 stroke-[2.5]" />
            </div>
            <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-red-500 border-2 border-dark-900 flex items-center justify-center">
              <span className="text-[9px] font-black text-white">!</span>
            </div>
          </div>
          <div>
            <h1 className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-100 to-emerald-300 bg-clip-text text-transparent">
              SubTrap
            </h1>
            <p className="text-xs text-slate-400 hidden sm:block">
              1-Click Calendar Kill Switch & Direct Cancellation Links
            </p>
          </div>
        </div>

        {/* Money Saved Badge (Clickable to jump to Dashboard) */}
        {totalSaved > 0 && (
          <button
            onClick={() => setActiveTab('dashboard')}
            className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/60 hover:bg-emerald-900/80 border border-emerald-500/30 text-emerald-400 text-xs font-semibold shadow-inner transition cursor-pointer"
            title="View full Savings Dashboard"
          >
            <IndianRupee className="w-3.5 h-3.5 text-emerald-400" />
            <span>₹{Math.round(totalSaved).toLocaleString('en-IN')} Saved from Traps!</span>
          </button>
        )}

        {/* Nav Tabs */}
        <nav className="flex items-center gap-1 bg-dark-800/90 p-1 rounded-xl border border-slate-700/60 text-xs font-medium">
          <button
            onClick={() => setActiveTab('shield')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all ${
              activeTab === 'shield'
                ? 'bg-brand-500 text-dark-950 font-bold shadow-md'
                : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
            }`}
          >
            <Shield className="w-3.5 h-3.5" />
            <span>Shield</span>
          </button>

          <button
            onClick={() => setActiveTab('vault')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all relative ${
              activeTab === 'vault'
                ? 'bg-brand-500 text-dark-950 font-bold shadow-md'
                : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
            }`}
          >
            <Vault className="w-3.5 h-3.5" />
            <span>Vault</span>
            {activeTrialsCount > 0 && (
              <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-black ${
                activeTab === 'vault' ? 'bg-dark-950 text-brand-400' : 'bg-red-500 text-white animate-pulse'
              }`}>
                {activeTrialsCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('directory')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all ${
              activeTab === 'directory'
                ? 'bg-brand-500 text-dark-950 font-bold shadow-md'
                : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Guillotine</span>
          </button>

          <button
            onClick={() => setActiveTab('dashboard')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all ${
              activeTab === 'dashboard'
                ? 'bg-brand-500 text-dark-950 font-bold shadow-md'
                : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
            }`}
          >
            <TrendingUp className="w-3.5 h-3.5" />
            <span>Savings</span>
          </button>
        </nav>
      </div>
    </header>
  );
}
