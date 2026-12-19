/**
 * SubTrap Background Service Worker (Manifest V3)
 * Handles context menus, badge notifications, and trial expiration alarms.
 */

// Install listener
chrome.runtime.onInstalled.addListener(async () => {
  // Create Context Menu for selected text
  chrome.contextMenus.create({
    id: 'subtrap-shield-selection',
    title: '🛡️ Shield Free Trial with SubTrap',
    contexts: ['selection']
  });

  // Setup periodic daily alarm for trial checking
  chrome.alarms.create('subtrap-check-trials', {
    periodInMinutes: 60 * 12 // every 12 hours
  });
});

// Context Menu click handler
chrome.contextMenus.onClicked.addListener(async (info, tab) => {
  if (info.menuItemId === 'subtrap-shield-selection' && info.selectionText) {
    // Store selected snippet in storage for popup to consume
    await chrome.storage.local.set({ 
      pendingTrialSnippet: info.selectionText,
      pendingSourceUrl: tab?.url || ''
    });

    // Provide user feedback via action badge (Rule 9)
    await chrome.action.setBadgeText({ text: 'NEW' });
    await chrome.action.setBadgeBackgroundColor({ color: '#10b981' });

    // Clear badge after 4 seconds
    setTimeout(async () => {
      await chrome.action.setBadgeText({ text: '' });
    }, 4000);
  }
});

// Periodic alarm handler for expiring trials
chrome.alarms.onAlarm.addListener(async (alarm) => {
  if (alarm.name === 'subtrap-check-trials') {
    const { subtrap_active_trials: trials = [] } = await chrome.storage.local.get('subtrap_active_trials');
    const now = Date.now();

    // Check for any trials expiring within 24 hours
    const urgentTrials = trials.filter(t => {
      const remainingMs = new Date(t.trialEndDate).getTime() - now;
      return remainingMs > 0 && remainingMs <= 24 * 60 * 60 * 1000;
    });

    if (urgentTrials.length > 0) {
      await chrome.action.setBadgeText({ text: String(urgentTrials.length) });
      await chrome.action.setBadgeBackgroundColor({ color: '#ef4444' });
    }
  }
});

// Message listener
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === 'GET_PENDING_SNIPPET') {
    (async () => {
      const data = await chrome.storage.local.get(['pendingTrialSnippet', 'pendingSourceUrl']);
      // Clear after retrieving
      if (data.pendingTrialSnippet) {
        await chrome.storage.local.remove(['pendingTrialSnippet', 'pendingSourceUrl']);
        await chrome.action.setBadgeText({ text: '' });
      }
      sendResponse(data);
    })();
    return true; // keeps channel open for async response (Rule 5)
  }
});
