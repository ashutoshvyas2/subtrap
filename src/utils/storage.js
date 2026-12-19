/**
 * Unified storage abstraction for Web demo mode (localStorage)
 * and Chrome Extension mode (chrome.storage.local).
 */

const STORAGE_KEYS = {
  TRIALS: 'subtrap_active_trials',
  HISTORY: 'subtrap_canceled_history',
  SAVED_AMOUNT: 'subtrap_total_saved_amount',
};

// Check if running in real Chrome Extension context with storage permission
const isChromeExtension = typeof chrome !== 'undefined' && 
                          chrome.storage && 
                          chrome.storage.local;

export async function getStoredTrials() {
  if (isChromeExtension) {
    return new Promise((resolve) => {
      chrome.storage.local.get([STORAGE_KEYS.TRIALS], (result) => {
        resolve(result[STORAGE_KEYS.TRIALS] || []);
      });
    });
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEYS.TRIALS);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.error('Error reading localStorage trials:', e);
    return [];
  }
}

export async function saveStoredTrials(trials) {
  if (isChromeExtension) {
    return new Promise((resolve) => {
      chrome.storage.local.set({ [STORAGE_KEYS.TRIALS]: trials }, () => {
        resolve();
      });
    });
  }

  try {
    localStorage.setItem(STORAGE_KEYS.TRIALS, JSON.stringify(trials));
  } catch (e) {
    console.error('Error saving localStorage trials:', e);
  }
}

export async function getStoredHistory() {
  if (isChromeExtension) {
    return new Promise((resolve) => {
      chrome.storage.local.get([STORAGE_KEYS.HISTORY], (result) => {
        resolve(result[STORAGE_KEYS.HISTORY] || []);
      });
    });
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEYS.HISTORY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.error('Error reading localStorage history:', e);
    return [];
  }
}

export async function saveStoredHistory(history) {
  if (isChromeExtension) {
    return new Promise((resolve) => {
      chrome.storage.local.set({ [STORAGE_KEYS.HISTORY]: history }, () => {
        resolve();
      });
    });
  }

  try {
    localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(history));
  } catch (e) {
    console.error('Error saving localStorage history:', e);
  }
}

export async function getTotalSaved() {
  if (isChromeExtension) {
    return new Promise((resolve) => {
      chrome.storage.local.get([STORAGE_KEYS.SAVED_AMOUNT], (result) => {
        resolve(result[STORAGE_KEYS.SAVED_AMOUNT] || 0);
      });
    });
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEYS.SAVED_AMOUNT);
    return raw ? parseFloat(raw) : 0;
  } catch (e) {
    return 0;
  }
}

export async function setTotalSavedDirect(amount) {
  const updated = Math.max(0, amount);
  if (isChromeExtension) {
    return new Promise((resolve) => {
      chrome.storage.local.set({ [STORAGE_KEYS.SAVED_AMOUNT]: updated }, () => {
        resolve(updated);
      });
    });
  }

  try {
    localStorage.setItem(STORAGE_KEYS.SAVED_AMOUNT, updated.toString());
  } catch (e) {
    console.error('Error saving total saved:', e);
  }
  return updated;
}

export async function updateTotalSaved(amountToAdd) {
  const current = await getTotalSaved();
  const updated = current + amountToAdd;

  if (isChromeExtension) {
    return new Promise((resolve) => {
      chrome.storage.local.set({ [STORAGE_KEYS.SAVED_AMOUNT]: updated }, () => {
        resolve(updated);
      });
    });
  }

  try {
    localStorage.setItem(STORAGE_KEYS.SAVED_AMOUNT, updated.toString());
  } catch (e) {
    console.error('Error saving total saved:', e);
  }
  return updated;
}
