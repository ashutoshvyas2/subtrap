import React, { useState } from 'react';
import { 
  TrendingUp, 
  PiggyBank, 
  IndianRupee, 
  ShieldCheck, 
  AlertCircle, 
  Sparkles, 
  RotateCcw, 
  Trash2, 
  Share2, 
  Check, 
  Layers,
  ArrowRight
} from 'lucide-react';

export default function SavingsDashboard({ 
  trials = [], 
  history = [], 
  totalSaved = 0, 
  onRestoreTrial, 
  onDeleteHistoryItem, 
  onClearHistory,
  onNavigate 
}) {
  const [copiedReport, setCopiedReport] = useState(false);

  // 1. Calculate Monthly & Annual Savings from History
  const monthlySaved = history.reduce((acc, item) => {
    const monthlyRate = item.interval === 'year' ? item.price / 12 : item.price;
    return acc + monthlyRate;
  }, 0);

  const annualSaved = history.reduce((acc, item) => {
    const yearlyRate = item.interval === 'year' ? item.price : item.price * 12;
    return acc + yearlyRate;
  }, 0);

  // 2. Active Trial Exposure (Capital currently at risk)
  const activeExposureMonthly = trials.reduce((acc, item) => {
    const monthlyRate = item.interval === 'year' ? item.price / 12 : item.price;
    return acc + monthlyRate;
  }, 0);

  const activeExposureAnnual = activeExposureMonthly * 12;

  // 3. Category Breakdown of Saved Money
  const categoryStats = history.reduce((acc, item) => {
    const cat = item.category || 'Other Subscriptions';
    const yearly = item.interval === 'year' ? item.price : item.price * 12;
    acc[cat] = (acc[cat] || 0) + yearly;
    return acc;
  }, {});

  const categoryEntries = Object.entries(categoryStats).sort((a, b) => b[1] - a[1]);

  // 4. Fun Real-World Indian Equivalent Milestone
  const getMilestoneBenchmark = (amount) => {
    if (amount <= 0) {
      return {
        title: "Your Journey Begins",
        detail: "Cancel your first trial in the Vault to start building your savings shield!"
      };
    }
    if (amount < 1500) {
      return {
        title: "🍿 Weekend Entertainment Funded",
        detail: `₹${Math.round(amount).toLocaleString('en-IN')} is enough for 3 IMAX movie tickets or 4 rounds of gourmet pizzas on Swiggy!`
      };
    }
    if (amount < 5000) {
      return {
        title: "🚀 4 Months of High-Speed Fiber Internet",
        detail: `You've preserved ₹${Math.round(amount).toLocaleString('en-IN')}! That's equivalent to 4-5 months of unlimited 300 Mbps broadband.`
      };
    }
    if (amount < 15000) {
      return {
        title: "👟 Premium Tech / Footwear Unlocked",
        detail: `₹${Math.round(amount).toLocaleString('en-IN')} retained! That covers a pair of premium sneakers, a Noise/OnePlus smartwatch, or 8 fine dinners.`
      };
    }
    if (amount < 35000) {
      return {
        title: "✈️ Round-Trip Flights & Getaways",
        detail: `₹${Math.round(amount).toLocaleString('en-IN')} avoided! You have saved enough for a round-trip flight and hotel weekend getaway in Goa or Kerala.`
      };
    }
    return {
      title: "🏖️ Ultimate Consumer Freedom",
      detail: `₹${Math.round(amount).toLocaleString('en-IN')} kept in your pocket! That's enough for a brand-new flagship smartphone or an entire luxury holiday.`
    };
  };

  const milestone = getMilestoneBenchmark(annualSaved || totalSaved);

  const handleCopyReport = () => {
    const reportText = [
      `🛡️ SubTrap Savings & Protection Report`,
      `---------------------------------------`,
      `💰 Monthly Saved: ₹${Math.round(monthlySaved).toLocaleString('en-IN')}/mo`,
      `📈 Annual Wealth Retained: ₹${Math.round(annualSaved).toLocaleString('en-IN')}/yr`,
      `⚔️ Traps Slain: ${history.length} subscriptions`,
      `⚠️ Active Trial Exposure: ₹${Math.round(activeExposureMonthly).toLocaleString('en-IN')}/mo`,
      ``,
      `Defeated with SubTrap 🚀`
    ].join('\n');

    navigator.clipboard.writeText(reportText);
    setCopiedReport(true);
    setTimeout(() => setCopiedReport(false), 3000);
  };

  const formatDate = (isoString) => {
    if (!isoString) return '';
    const d = new Date(isoString);
    return d.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Top Header Card */}
      <div className="rounded-2xl bg-gradient-to-br from-dark-900 via-slate-900 to-emerald-950/40 border border-slate-800 p-5 sm:p-6 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-semibold border border-emerald-500/20">
            <PiggyBank className="w-3.5 h-3.5" />
            <span>Wealth Retention Engine</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
            Subscription Savings & Risk Dashboard
          </h2>
          <p className="text-xs sm:text-sm text-slate-300">
            Real-time analytics on recurring charges avoided, live trial risk exposure, and your history of defeated traps.
          </p>
        </div>

        <button
          onClick={handleCopyReport}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-700 transition shadow-sm active:scale-95 shrink-0"
        >
          {copiedReport ? (
            <>
              <Check className="w-4 h-4 text-emerald-400" />
              <span>Report Copied!</span>
            </>
          ) : (
            <>
              <Share2 className="w-4 h-4 text-emerald-400" />
              <span>Share Summary</span>
            </>
          )}
        </button>
      </div>

      {/* 4 Main KPI Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Monthly Saved */}
        <div className="rounded-2xl bg-dark-900/90 border border-slate-800 p-4 space-y-2 relative overflow-hidden shadow-lg">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase tracking-wider">Monthly Run-Rate Saved</span>
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
              <IndianRupee className="w-4 h-4" />
            </div>
          </div>
          <div>
            <div className="text-2xl font-extrabold text-white">
              ₹{Math.round(monthlySaved).toLocaleString('en-IN')}
              <span className="text-xs font-normal text-slate-400"> / month</span>
            </div>
            <p className="text-[11px] text-emerald-400 font-medium mt-1">
              ✓ Recurring cash drain stopped
            </p>
          </div>
        </div>

        {/* Annualized Saved */}
        <div className="rounded-2xl bg-gradient-to-br from-emerald-950/40 via-dark-900 to-dark-950 border border-emerald-500/30 p-4 space-y-2 relative overflow-hidden shadow-lg glass-glow-brand">
          <div className="flex items-center justify-between text-emerald-300">
            <span className="text-xs font-bold uppercase tracking-wider">Annual Wealth Retained</span>
            <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-300 flex items-center justify-center">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div>
            <div className="text-2xl font-black text-emerald-400">
              ₹{Math.round(annualSaved).toLocaleString('en-IN')}
              <span className="text-xs font-normal text-slate-300"> / year</span>
            </div>
            <p className="text-[11px] text-slate-300 mt-1">
              Projected 12-month wealth kept
            </p>
          </div>
        </div>

        {/* Active Capital at Risk */}
        <div className={`rounded-2xl bg-dark-900/90 border p-4 space-y-2 relative overflow-hidden shadow-lg transition ${
          activeExposureMonthly > 0 ? 'border-amber-500/40' : 'border-slate-800'
        }`}>
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase tracking-wider">Active Trial Risk</span>
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
              activeExposureMonthly > 0 ? 'bg-amber-500/10 text-amber-400' : 'bg-slate-800 text-slate-400'
            }`}>
              <AlertCircle className="w-4 h-4" />
            </div>
          </div>
          <div>
            <div className="text-2xl font-extrabold text-amber-400">
              ₹{Math.round(activeExposureMonthly).toLocaleString('en-IN')}
              <span className="text-xs font-normal text-slate-400"> / month</span>
            </div>
            <p className="text-[11px] text-slate-400 mt-1">
              {trials.length} active {trials.length === 1 ? 'trial' : 'trials'} under surveillance
            </p>
          </div>
        </div>

        {/* Traps Slain */}
        <div className="rounded-2xl bg-dark-900/90 border border-slate-800 p-4 space-y-2 relative overflow-hidden shadow-lg">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase tracking-wider">Traps Defeated</span>
            <div className="w-8 h-8 rounded-lg bg-blue-500/10 text-blue-400 flex items-center justify-center">
              <ShieldCheck className="w-4 h-4" />
            </div>
          </div>
          <div>
            <div className="text-2xl font-extrabold text-white">
              {history.length}
              <span className="text-xs font-normal text-slate-400"> Slain</span>
            </div>
            <p className="text-[11px] text-blue-400 font-medium mt-1">
              Subscriptions neutralized
            </p>
          </div>
        </div>
      </div>

      {/* Real-World Indian Milestone Box */}
      <div className="rounded-2xl bg-dark-900/80 border border-slate-800 p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/30 text-purple-400 flex items-center justify-center shrink-0 mt-0.5">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-purple-400 mb-0.5">
              Real-World Impact
            </div>
            <h4 className="text-base font-extrabold text-white">
              {milestone.title}
            </h4>
            <p className="text-xs text-slate-300 mt-0.5 max-w-2xl leading-relaxed">
              {milestone.detail}
            </p>
          </div>
        </div>

        {annualSaved === 0 && (
          <button
            onClick={() => onNavigate('vault')}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-dark-950 text-xs font-bold transition shrink-0"
          >
            <span>View Active Vault</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Category Breakdown (if any history) */}
      {categoryEntries.length > 0 && (
        <div className="rounded-2xl bg-dark-900/90 border border-slate-800 p-5 space-y-4 shadow-lg">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-emerald-400" />
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                Avoided Subscriptions by Category
              </h3>
            </div>
            <span className="text-xs text-slate-400">
              {categoryEntries.length} {categoryEntries.length === 1 ? 'Category' : 'Categories'}
            </span>
          </div>

          <div className="space-y-3">
            {categoryEntries.map(([catName, catAmount]) => {
              const pct = annualSaved > 0 ? Math.round((catAmount / annualSaved) * 100) : 0;
              return (
                <div key={catName} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-200">{catName}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-emerald-400 font-bold">
                        ₹{Math.round(catAmount).toLocaleString('en-IN')}/yr
                      </span>
                      <span className="text-slate-500 font-mono">({pct}%)</span>
                    </div>
                  </div>
                  <div className="w-full bg-dark-950 rounded-full h-2 overflow-hidden border border-slate-800">
                    <div
                      className="bg-gradient-to-r from-emerald-500 to-brand-500 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* The Graveyard of Slain Subscriptions (History Log) */}
      <div className="rounded-2xl bg-dark-900/90 border border-slate-800 p-5 space-y-4 shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Wall of Slain Subscriptions (History)</span>
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Every free-trial trap successfully cancelled before the billing cycle initiated.
            </p>
          </div>

          {history.length > 0 && (
            <button
              onClick={onClearHistory}
              className="text-xs text-slate-500 hover:text-red-400 transition flex items-center gap-1"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear History</span>
            </button>
          )}
        </div>

        {history.length === 0 ? (
          <div className="rounded-xl bg-dark-950 p-8 text-center border border-slate-800/80 space-y-3">
            <div className="w-12 h-12 rounded-xl bg-slate-800/60 text-slate-400 flex items-center justify-center mx-auto">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <h4 className="text-sm font-bold text-white">No Slain Traps Yet</h4>
              <p className="text-xs text-slate-400 max-w-sm mx-auto">
                When you cancel a trial in the Vault and click "Canceled!", it will be permanently recorded here with your accumulated savings.
              </p>
            </div>
            <button
              onClick={() => onNavigate('vault')}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition"
            >
              Check Active Vault
            </button>
          </div>
        ) : (
          <div className="space-y-2.5">
            {history.map((item) => {
              const itemAnnual = item.interval === 'year' ? item.price : item.price * 12;
              return (
                <div
                  key={item.id}
                  className="rounded-xl bg-dark-950 border border-slate-800/80 hover:border-slate-700 p-3.5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 transition"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                        {item.category || 'Subscription'}
                      </span>
                      <span className="text-[11px] text-slate-400">
                        Canceled on {formatDate(item.dateCanceled)}
                      </span>
                    </div>
                    <h4 className="text-sm font-bold text-white truncate">
                      {item.serviceName}
                    </h4>
                  </div>

                  <div className="flex items-center gap-4 self-end sm:self-center">
                    <div className="text-right">
                      <span className="text-xs font-extrabold text-emerald-400 block">
                        +₹{Math.round(itemAnnual).toLocaleString('en-IN')}/yr
                      </span>
                      <span className="text-[10px] text-slate-500 block">
                        (₹{Math.round(item.price).toLocaleString('en-IN')}/{item.interval})
                      </span>
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => onRestoreTrial(item)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-emerald-400 hover:bg-slate-800 transition"
                        title="Restore back to Active Vault"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => onDeleteHistoryItem(item.id)}
                        className="p-1.5 rounded-lg text-slate-500 hover:text-red-400 hover:bg-slate-800 transition"
                        title="Delete log entry"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
