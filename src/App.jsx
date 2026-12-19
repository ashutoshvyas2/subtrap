import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import ShieldParser from './components/ShieldParser';
import TrialsVault from './components/TrialsVault';
import DirectorySearch from './components/DirectorySearch';
import SavingsDashboard from './components/SavingsDashboard';
import { 
  getStoredTrials, 
  saveStoredTrials, 
  getTotalSaved, 
  updateTotalSaved,
  getStoredHistory,
  saveStoredHistory,
  setTotalSavedDirect
} from './utils/storage';

export default function App() {
  const [activeTab, setActiveTab] = useState('shield');
  const [trials, setTrials] = useState([]);
  const [history, setHistory] = useState([]);
  const [totalSaved, setTotalSaved] = useState(0);
  const [toastMessage, setToastMessage] = useState(null);
  const [shieldPrefill, setShieldPrefill] = useState('');

  // Load initial data from storage
  useEffect(() => {
    async function loadData() {
      const storedTrials = await getStoredTrials();
      setTrials(storedTrials);
      const storedHistory = await getStoredHistory();
      setHistory(storedHistory);
      const saved = await getTotalSaved();
      setTotalSaved(saved);
    }
    loadData();
  }, []);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleAddTrial = async (newTrial) => {
    const updated = [newTrial, ...trials];
    setTrials(updated);
    await saveStoredTrials(updated);
    showToast(`🛡️ "${newTrial.serviceName}" added to SubTrap Vault!`);
  };

  const handleRemoveTrial = async (trialId) => {
    const updated = trials.filter(t => t.id !== trialId);
    setTrials(updated);
    await saveStoredTrials(updated);
    showToast('Removed from tracking.');
  };

  const handleCancelTrial = async (trial) => {
    // Annualized calculation: monthly price * 12 or price * 1
    const savings = trial.interval === 'year' ? trial.price : trial.price * 12;
    const newTotal = await updateTotalSaved(savings);
    setTotalSaved(newTotal);

    // Remove from active trials
    const updatedTrials = trials.filter(t => t.id !== trial.id);
    setTrials(updatedTrials);
    await saveStoredTrials(updatedTrials);

    // Add to Slain History log
    const historyItem = {
      ...trial,
      dateCanceled: new Date().toISOString(),
      category: trial.matchedDirectoryItem?.category || trial.category || 'Subscription',
      annualSavings: savings,
    };
    const updatedHistory = [historyItem, ...history];
    setHistory(updatedHistory);
    await saveStoredHistory(updatedHistory);

    showToast(`🎉 Canceled ${trial.serviceName}! Saved ~${trial.currency || '₹'}${Math.round(savings).toLocaleString('en-IN')} this year!`);
  };

  const handleRestoreTrial = async (historyItem) => {
    // Remove from history
    const updatedHistory = history.filter(h => h.id !== historyItem.id);
    setHistory(updatedHistory);
    await saveStoredHistory(updatedHistory);

    // Restore to active trials
    const restoredTrial = {
      ...historyItem,
      status: 'active'
    };
    delete restoredTrial.dateCanceled;
    delete restoredTrial.annualSavings;
    const updatedTrials = [restoredTrial, ...trials];
    setTrials(updatedTrials);
    await saveStoredTrials(updatedTrials);

    // Deduct from total saved
    const itemAnnual = historyItem.interval === 'year' ? historyItem.price : historyItem.price * 12;
    const newTotal = Math.max(0, totalSaved - itemAnnual);
    await setTotalSavedDirect(newTotal);
    setTotalSaved(newTotal);

    showToast(`↩️ Restored "${historyItem.serviceName}" back to Vault.`);
  };

  const handleDeleteHistoryItem = async (id) => {
    const itemToDelete = history.find(h => h.id === id);
    const updatedHistory = history.filter(h => h.id !== id);
    setHistory(updatedHistory);
    await saveStoredHistory(updatedHistory);

    if (itemToDelete) {
      const itemAnnual = itemToDelete.interval === 'year' ? itemToDelete.price : itemToDelete.price * 12;
      const newTotal = Math.max(0, totalSaved - itemAnnual);
      await setTotalSavedDirect(newTotal);
      setTotalSaved(newTotal);
    }
    showToast('Deleted log entry.');
  };

  const handleClearHistory = async () => {
    if (!window.confirm('Are you sure you want to clear your canceled subscription history?')) return;
    setHistory([]);
    await saveStoredHistory([]);
    await setTotalSavedDirect(0);
    setTotalSaved(0);
    showToast('History cleared.');
  };

  const handleShieldService = (service) => {
    const snippet = `Order Confirmation - ${service.name}
Subscription: Free Trial (7 Days)
Next Billing Date: in 7 days
Renewal Rate: ${service.currency}${service.defaultPrice.toFixed(2)}/${service.interval}
Manage at: ${service.directCancelUrl}`;
    setShieldPrefill(snippet);
    setActiveTab('shield');
    showToast(`🛡️ Loaded ${service.name} into Shield!`);
  };

  return (
    <div className="min-h-screen bg-dark-950 text-slate-100 flex flex-col">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 animate-in fade-in slide-in-from-bottom-3 duration-200">
          <div className="px-4 py-3 rounded-xl bg-slate-900 border border-emerald-500/50 text-emerald-300 text-xs sm:text-sm font-bold shadow-2xl flex items-center gap-2">
            <span>{toastMessage}</span>
          </div>
        </div>
      )}

      {/* Navigation Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        activeTrialsCount={trials.length}
        totalSaved={totalSaved}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-6 sm:px-6 space-y-6">
        {activeTab === 'shield' && (
          <ShieldParser
            onAddTrial={handleAddTrial}
            prefillSnippet={shieldPrefill}
          />
        )}

        {activeTab === 'vault' && (
          <TrialsVault
            trials={trials}
            onRemoveTrial={handleRemoveTrial}
            onCancelTrial={handleCancelTrial}
            onSwitchToShield={() => setActiveTab('shield')}
          />
        )}

        {activeTab === 'directory' && (
          <DirectorySearch
            onShieldService={handleShieldService}
          />
        )}

        {activeTab === 'dashboard' && (
          <SavingsDashboard
            trials={trials}
            history={history}
            totalSaved={totalSaved}
            onRestoreTrial={handleRestoreTrial}
            onDeleteHistoryItem={handleDeleteHistoryItem}
            onClearHistory={handleClearHistory}
            onNavigate={(tab) => setActiveTab(tab)}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-dark-950/80 px-4 py-4 text-center text-xs text-slate-500 space-y-1">
        <p>
          SubTrap — Built with React & Chrome Extension MV3.
        </p>
        <p className="text-[11px] text-slate-600">
          Zero logins. Zero trackers. 100% Client-Side. Never pay for an app you deleted 6 months ago.
        </p>
      </footer>
    </div>
  );
}
