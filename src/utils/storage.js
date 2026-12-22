/**
 * Client-side browser storage helper using localStorage.
 */

const STORAGE_KEYS = {
  TRIALS: 'subtrap_active_trials',
  HISTORY: 'subtrap_canceled_history',
  SAVED_AMOUNT: 'subtrap_total_saved_amount',
};

export async function getStoredTrials() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.TRIALS);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.error('Error reading localStorage trials:', e);
    return [];
  }
}

export async function saveStoredTrials(trials) {
  try {
    localStorage.setItem(STORAGE_KEYS.TRIALS, JSON.stringify(trials));
  } catch (e) {
    console.error('Error saving localStorage trials:', e);
  }
}

export async function getStoredHistory() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.HISTORY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.error('Error reading localStorage history:', e);
    return [];
  }
}

export async function saveStoredHistory(history) {
  try {
    localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(history));
  } catch (e) {
    console.error('Error saving localStorage history:', e);
  }
}

export async function getTotalSaved() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.SAVED_AMOUNT);
    return raw ? parseFloat(raw) : 0;
  } catch (e) {
    return 0;
  }
}

export async function setTotalSavedDirect(amount) {
  const updated = Math.max(0, amount);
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
  try {
    localStorage.setItem(STORAGE_KEYS.SAVED_AMOUNT, updated.toString());
  } catch (e) {
    console.error('Error saving total saved:', e);
  }
  return updated;
}
