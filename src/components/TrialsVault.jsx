import React, { useState, useEffect } from 'react';
import { 
  Vault, 
  Clock, 
  ExternalLink, 
  Calendar, 
  Trash2, 
  CheckCircle2, 
  AlertOctagon,
  Sparkles,
  ShieldCheck,
  DollarSign
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { buildGoogleCalendarUrl } from '../utils/calendar';

export default function TrialsVault({ trials, onRemoveTrial, onCancelTrial, onSwitchToShield }) {
  const [now, setNow] = useState(Date.now());

  // Real-time ticking countdown
  useEffect(() => {
    const timer = setInterval(() => {
      setNow(Date.now());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const triggerCelebration = (trial) => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });
    onCancelTrial(trial);
  };

  const getUrgency = (expiryIso) => {
    const diff = new Date(expiryIso).getTime() - now;
    if (diff <= 0) return { label: 'EXPIRED / CHARGED', color: 'bg-red-600 text-white', border: 'border-red-600', pulse: true, isExpired: true };
    const hours = diff / (1000 * 60 * 60);
    if (hours <= 24) return { label: 'EMERGENCY: CANCEL TODAY', color: 'bg-red-500/20 text-red-400 border border-red-500/40', border: 'border-red-500', pulse: true };
    if (hours <= 48) return { label: 'WARNING: < 48H REMAINING', color: 'bg-amber-500/20 text-amber-300 border border-amber-500/40', border: 'border-amber-500', pulse: false };
    return { label: 'SAFE', color: 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40', border: 'border-slate-800', pulse: false };
  };

  const formatCountdown = (expiryIso) => {
    const diff = new Date(expiryIso).getTime() - now;
    if (diff <= 0) return '00d 00h 00m 00s';

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    return `${String(days).padStart(2, '0')}d ${String(hours).padStart(2, '0')}h ${String(minutes).padStart(2, '0')}m ${String(seconds).padStart(2, '0')}s`;
  };

  if (!trials || trials.length === 0) {
    return (
      <div className="glass-card rounded-2xl p-8 sm:p-12 text-center border border-slate-800 space-y-4 max-w-xl mx-auto my-6">
        <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto shadow-inner">
          <ShieldCheck className="w-8 h-8" />
        </div>
        <div className="space-y-1">
          <h3 className="text-xl font-bold text-white">Your Trial Vault is Empty!</h3>
          <p className="text-xs sm:text-sm text-slate-400">
            No active free trials are currently creeping toward an unwanted renewal charge.
          </p>
        </div>
        <button
          onClick={onSwitchToShield}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-500 hover:bg-brand-600 text-dark-950 font-extrabold text-xs shadow-lg transition"
        >
          <Sparkles className="w-4 h-4" />
          <span>Shield a New Free Trial</span>
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h2 className="text-xl font-extrabold text-white flex items-center gap-2">
            <Vault className="w-5 h-5 text-emerald-400" />
            <span>Active Trials Kill-Switch Vault</span>
          </h2>
          <p className="text-xs text-slate-400">
            Tracked trials with live countdowns and instant guillotine cancellation links.
          </p>
        </div>
        <span className="text-xs px-2.5 py-1 rounded-full bg-slate-800 border border-slate-700 text-slate-300 font-semibold self-start sm:self-auto">
          {trials.length} Active {trials.length === 1 ? 'Trial' : 'Trials'} Under Surveillance
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {trials.map((trial) => {
          const urgency = getUrgency(trial.trialEndDate);
          const gcalUrl = buildGoogleCalendarUrl(trial);

          return (
            <div
              key={trial.id}
              className={`rounded-2xl bg-gradient-to-br from-dark-900 to-slate-900 border p-5 shadow-xl space-y-4 transition-all ${urgency.border} ${
                urgency.pulse ? 'glass-glow-danger animate-pulse-subtle' : ''
              }`}
            >
              {/* Header */}
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded tracking-wider ${urgency.color}`}>
                      {urgency.label}
                    </span>
                    {trial.matchedDirectoryItem && (
                      <span className="text-[10px] text-emerald-400 font-medium">
                        ✓ Verified Link
                      </span>
                    )}
                  </div>
                  <h3 className="text-lg font-black text-white truncate">
                    {trial.serviceName}
                  </h3>
                </div>

                <div className="text-right shrink-0">
                  <span className="text-[11px] text-slate-400 block">Renews at</span>
                  <span className="text-base font-extrabold text-red-400">
                    {trial.currency}{trial.price.toLocaleString('en-IN')}
                  </span>
                  <span className="text-[10px] text-slate-500"> / {trial.interval}</span>
                </div>
              </div>

              {/* Countdown Display Box */}
              <div className="rounded-xl bg-dark-950 p-3 border border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Clock className={`w-4 h-4 ${urgency.pulse ? 'text-red-400 animate-spin' : 'text-slate-400'}`} />
                  <span className="text-xs text-slate-400">Time to Cancel:</span>
                </div>
                <span className="font-mono text-sm sm:text-base font-bold text-white tracking-wider">
                  {formatCountdown(trial.trialEndDate)}
                </span>
              </div>

              {/* Dark Pattern Snippet */}
              {trial.darkPatternNotes && (
                <p className="text-[11px] text-slate-400 bg-slate-800/40 p-2.5 rounded-lg border border-slate-800/80 line-clamp-2">
                  <span className="text-amber-400 font-semibold">Heads up:</span> {trial.darkPatternNotes}
                </p>
              )}

              {/* Action Buttons */}
              <div className="pt-2 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  {/* Cancel Now Direct Link */}
                  <a
                    href={trial.directCancelUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-600/90 hover:bg-red-500 text-white font-bold text-xs shadow-md transition"
                    title="Open the direct hidden cancellation page"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Cancel Page</span>
                  </a>

                  {/* Calendar Event */}
                  <a
                    href={gcalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition"
                    title="Open or Re-add Google Calendar Alert"
                  >
                    <Calendar className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Calendar</span>
                  </a>
                </div>

                <div className="flex items-center gap-1.5">
                  {/* Mark Canceled Success Button */}
                  <button
                    onClick={() => triggerCelebration(trial)}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-950/80 hover:bg-emerald-900 border border-emerald-500/40 text-emerald-300 font-bold text-xs transition"
                    title="Mark this trial as canceled and record money saved!"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Canceled!</span>
                  </button>

                  {/* Delete */}
                  <button
                    onClick={() => onRemoveTrial(trial.id)}
                    className="p-1.5 rounded-lg text-slate-500 hover:text-red-400 hover:bg-slate-800/60 transition"
                    title="Remove from tracking"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
