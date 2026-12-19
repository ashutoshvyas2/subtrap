import React, { useState, useEffect } from 'react';
import { 
  ShieldAlert, 
  Calendar, 
  ExternalLink, 
  Download, 
  CheckCircle, 
  Sparkles, 
  Clock, 
  AlertTriangle,
  ArrowRight,
  ClipboardPaste,
  HelpCircle,
  Plus
} from 'lucide-react';
import { SAMPLE_PRESETS } from '../data/samplePresets';
import { parseTrialConfirmation } from '../utils/parser';
import { buildGoogleCalendarUrl, downloadIcsFile } from '../utils/calendar';

export default function ShieldParser({ onAddTrial, onOpenCalendarModal, prefillSnippet }) {
  const [inputText, setInputText] = useState(prefillSnippet || '');
  const [bufferHours, setBufferHours] = useState(24);
  const [parsedResult, setParsedResult] = useState(null);
  const [copiedGCal, setCopiedGCal] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  // Sync prefillSnippet when changed
  useEffect(() => {
    if (prefillSnippet) {
      setInputText(prefillSnippet);
    }
  }, [prefillSnippet]);

  // Auto-parse on text change or buffer change
  useEffect(() => {
    if (inputText.trim()) {
      const parsed = parseTrialConfirmation(inputText, bufferHours);
      setParsedResult(parsed);
      setSavedSuccess(false);
    } else {
      setParsedResult(null);
    }
  }, [inputText, bufferHours]);

  // Check for snippet sent via Chrome context menu
  useEffect(() => {
    if (typeof chrome !== 'undefined' && chrome.runtime?.sendMessage) {
      try {
        chrome.runtime.sendMessage({ action: 'GET_PENDING_SNIPPET' }, (res) => {
          if (chrome.runtime.lastError) return;
          if (res?.pendingTrialSnippet) {
            setInputText(res.pendingTrialSnippet);
          }
        });
      } catch (e) {
        // Not in extension context
      }
    }
  }, []);

  const handleSelectPreset = (preset) => {
    setInputText(preset.rawText);
  };

  const handlePasteClipboard = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) setInputText(text);
    } catch (err) {
      console.warn('Could not read clipboard automatically', err);
    }
  };

  const handleAddToVault = () => {
    if (!parsedResult) return;
    const newTrial = {
      id: `trial_${Date.now()}`,
      ...parsedResult,
      dateAdded: new Date().toISOString(),
      status: 'active'
    };
    onAddTrial(newTrial);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  const gcalUrl = parsedResult ? buildGoogleCalendarUrl(parsedResult) : '#';

  const formatDisplayDate = (isoStr) => {
    if (!isoStr) return '';
    const d = new Date(isoStr);
    return d.toLocaleDateString(undefined, { 
      weekday: 'short', 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="space-y-6">
      {/* Intro Hero Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 via-dark-900 to-emerald-950/40 border border-slate-800 p-5 sm:p-6 shadow-xl">
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-1.5 max-w-xl">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-semibold border border-emerald-500/20">
              <Sparkles className="w-3.5 h-3.5" />
              <span>SubTrap</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
              Paste the Confirmation. We Build the Kill Switch.
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Never let a 7-day trial to edit one PDF turn into a 6-month zombie bill. SubTrap extracts the renewal deadline, creates a 1-click Google Calendar alert, and hands you the direct link to the hidden cancellation page.
            </p>
          </div>

          <button
            onClick={handlePasteClipboard}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-700 transition shadow-sm active:scale-95 shrink-0"
          >
            <ClipboardPaste className="w-4 h-4 text-emerald-400" />
            <span>Paste from Clipboard</span>
          </button>
        </div>
      </div>

      {/* Preset Quick Test Buttons */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
            <span>⚡ Quick Demo Presets</span>
            <span className="text-[10px] text-slate-500 font-normal">(Click to test instantly)</span>
          </span>
          {inputText && (
            <button
              onClick={() => setInputText('')}
              className="text-xs text-slate-400 hover:text-red-400 underline"
            >
              Clear Text
            </button>
          )}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
          {SAMPLE_PRESETS.map((preset) => (
            <button
              key={preset.id}
              onClick={() => handleSelectPreset(preset)}
              className="group text-left p-2.5 rounded-xl bg-dark-900/90 hover:bg-dark-800/90 border border-slate-800 hover:border-emerald-500/50 transition-all shadow-sm flex items-start gap-2.5"
            >
              <div className="w-7 h-7 rounded-lg bg-slate-800 group-hover:bg-emerald-500/20 text-slate-300 group-hover:text-emerald-400 flex items-center justify-center shrink-0 transition-colors">
                <ShieldAlert className="w-4 h-4" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-1">
                  <h4 className="text-xs font-bold text-slate-200 truncate group-hover:text-emerald-300">
                    {preset.title}
                  </h4>
                </div>
                <p className="text-[11px] text-slate-400 truncate">
                  {preset.subtitle}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Main Parser Input Card */}
      <div className="glass-card rounded-2xl p-4 sm:p-5 border border-slate-800 space-y-4">
        <div>
          <label className="block text-xs font-bold text-slate-300 mb-1.5">
            Paste Confirmation Email, Receipt, or Checkout Snippet:
          </label>
          <textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="e.g. 'Thank you for your order! Your 7-day free trial of Adobe Acrobat Pro ends on Oct 23. You will be billed ₹1,644/mo thereafter...'"
            rows={4}
            className="w-full rounded-xl bg-dark-950 border border-slate-800 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 p-3 text-xs sm:text-sm text-slate-200 placeholder-slate-500 resize-y font-mono"
          />
        </div>

        {/* Buffer Configuration */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-800/80">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-emerald-400" />
            <span className="text-xs font-semibold text-slate-300">Kill Switch Alert Window:</span>
          </div>

          <div className="flex items-center gap-1.5 bg-dark-950 p-1 rounded-xl border border-slate-800 text-xs">
            <button
              type="button"
              onClick={() => setBufferHours(48)}
              className={`px-2.5 py-1 rounded-lg font-medium transition ${
                bufferHours === 48 
                  ? 'bg-slate-700 text-white font-bold' 
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              48h Before
            </button>
            <button
              type="button"
              onClick={() => setBufferHours(24)}
              className={`px-2.5 py-1 rounded-lg font-medium transition ${
                bufferHours === 24 
                  ? 'bg-emerald-500 text-dark-950 font-bold' 
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              24h Before (Recommended)
            </button>
            <button
              type="button"
              onClick={() => setBufferHours(6)}
              className={`px-2.5 py-1 rounded-lg font-medium transition ${
                bufferHours === 6 
                  ? 'bg-red-500/80 text-white font-bold' 
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              6h Before (Danger)
            </button>
          </div>
        </div>
      </div>

      {/* Extracted Shield Intelligence Card */}
      {parsedResult && (
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-b from-dark-900 to-slate-900 border-2 border-emerald-500/40 p-5 sm:p-6 shadow-2xl glass-glow-brand space-y-5 animate-in fade-in duration-300">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-800">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  🎯 Auto-Detected Target
                </span>
                <span className="text-[11px] text-slate-400">
                  Confidence: {parsedResult.confidence}
                </span>
              </div>
              <h3 className="text-2xl font-black text-white mt-1">
                {parsedResult.serviceName}
              </h3>
            </div>

            <div className="text-right sm:text-right">
              <span className="text-xs text-slate-400">Recurring Charge At Stake</span>
              <div className="text-xl sm:text-2xl font-extrabold text-red-400">
                {parsedResult.currency}{parsedResult.price.toLocaleString('en-IN')}
                <span className="text-xs font-normal text-slate-400"> / {parsedResult.interval}</span>
              </div>
            </div>
          </div>

          {/* Metric Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div className="p-3 rounded-xl bg-dark-950/70 border border-slate-800">
              <span className="text-slate-400 block mb-1">Trial Length</span>
              <span className="text-sm font-bold text-slate-200">
                {parsedResult.trialDays} Days Free
              </span>
            </div>

            <div className="p-3 rounded-xl bg-dark-950/70 border border-slate-800">
              <span className="text-slate-400 block mb-1">Trial Renews On</span>
              <span className="text-sm font-bold text-amber-400">
                {formatDisplayDate(parsedResult.trialEndDate)}
              </span>
            </div>

            <div className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-500/30">
              <span className="text-emerald-300 block mb-1 font-semibold">🚨 SubTrap Kill Switch Date</span>
              <span className="text-sm font-extrabold text-emerald-400">
                {formatDisplayDate(parsedResult.killSwitchDate)}
              </span>
            </div>
          </div>

          {/* Dark Pattern Intel */}
          <div className="p-3.5 rounded-xl bg-red-950/30 border border-red-500/30 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
            <div className="space-y-1 text-xs">
              <h5 className="font-bold text-red-300">
                Dark Pattern & Retention Trap Intel:
              </h5>
              <p className="text-slate-300 leading-relaxed">
                {parsedResult.darkPatternNotes}
              </p>
            </div>
          </div>

          {/* Primary Action Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
            {/* 1-Click Google Calendar */}
            <a
              href={gcalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-brand-600 hover:from-emerald-400 hover:to-brand-500 text-dark-950 font-black text-sm shadow-lg shadow-emerald-500/25 transition-all transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <Calendar className="w-4 h-4 stroke-[2.5]" />
              <span>1-Click Google Calendar Alert</span>
              <ExternalLink className="w-3.5 h-3.5 ml-1 opacity-70" />
            </a>

            {/* Download .ICS */}
            <button
              onClick={() => downloadIcsFile(parsedResult)}
              className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-700 transition"
              title="Download iCal file for Apple Calendar, Outlook, etc."
            >
              <Download className="w-4 h-4 text-emerald-400" />
              <span>.ICS File</span>
            </button>

            {/* Direct Hidden Cancellation Page */}
            <a
              href={parsedResult.directCancelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-dark-950 hover:bg-slate-800 text-red-400 hover:text-red-300 text-xs font-bold border border-red-500/40 transition"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Direct Cancel URL</span>
            </a>

            {/* Save to Vault */}
            <button
              onClick={handleAddToVault}
              disabled={savedSuccess}
              className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-xs font-bold transition border ${
                savedSuccess
                  ? 'bg-emerald-900/60 border-emerald-500 text-emerald-300'
                  : 'bg-slate-800 hover:bg-slate-700 border-slate-700 text-slate-200'
              }`}
            >
              {savedSuccess ? (
                <>
                  <CheckCircle className="w-4 h-4 text-emerald-400" />
                  <span>Added to Vault!</span>
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4" />
                  <span>Save to Vault</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
