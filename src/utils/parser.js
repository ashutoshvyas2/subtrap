import { CANCEL_DIRECTORY, findServiceMatch } from '../data/cancelDirectory.js';

/**
 * Smart heuristic parser for trial confirmation text, emails, and receipts.
 */
export function parseTrialConfirmation(text, bufferHours = 24) {
  if (!text || typeof text !== 'string') {
    return null;
  }

  const clean = text.trim();
  if (clean.length < 5) return null;

  // 1. Service Name Detection
  let serviceName = '';
  let matchedDirectoryItem = null;

  // Check known services first
  for (const item of CANCEL_DIRECTORY) {
    const reg = new RegExp(`\\b(${item.id}|${item.name}|${item.aliases.join('|')})\\b`, 'i');
    if (reg.test(clean)) {
      serviceName = item.name;
      matchedDirectoryItem = item;
      break;
    }
  }

  // Fallback heuristic: Look for patterns like "Product: X", "Welcome to X", "Subscription: X"
  if (!serviceName) {
    const headerMatch = clean.match(/(?:Product|Subscription|Welcome to|Order Confirmation for|Order Confirmation -)\s*:?\s*([A-Za-z0-9\s+]+?)(?:\r?\n|\.|\!|\()/i);
    if (headerMatch && headerMatch[1]) {
      serviceName = headerMatch[1].trim();
      matchedDirectoryItem = findServiceMatch(serviceName);
    } else {
      serviceName = 'Unknown Subscription';
    }
  }

  // 2. Trial Duration & End Date Detection
  let trialDays = 7; // default standard
  const now = new Date();
  let trialEndDate = null;

  // Regex patterns: "7-day free trial", "14 days", "30 days", "1 month"
  const durationMatch = clean.match(/(\d+)\s*[- ]\s*(day|days|week|weeks|month|months)\s*(?:free|trial)?/i) ||
                        clean.match(/(?:trial|free for)\s*(\d+)\s*(day|days|week|weeks|month|months)/i) ||
                        clean.match(/in\s*(\d+)\s*(day|days|week|weeks|month|months)/i);

  if (durationMatch) {
    const num = parseInt(durationMatch[1], 10);
    const unit = durationMatch[2].toLowerCase();
    if (unit.startsWith('day')) {
      trialDays = num;
    } else if (unit.startsWith('week')) {
      trialDays = num * 7;
    } else if (unit.startsWith('month')) {
      trialDays = num * 30;
    }
    trialEndDate = new Date(now.getTime() + trialDays * 24 * 60 * 60 * 1000);
  } else {
    // Look for explicit date: e.g. "ends on Oct 23, 2026" or "Next billing date: 2026-10-23"
    const dateMatch = clean.match(/(?:ends on|active until|renews on|billing date:?|until)\s*([A-Za-z]{3,9}\s+\d{1,2},?\s+\d{4}|\d{4}-\d{2}-\d{2}|\d{1,2}\/\d{1,2}\/\d{4})/i);
    if (dateMatch && dateMatch[1]) {
      const parsedDate = new Date(dateMatch[1]);
      if (!isNaN(parsedDate.getTime()) && parsedDate > now) {
        trialEndDate = parsedDate;
        trialDays = Math.max(1, Math.round((trialEndDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)));
      }
    }
  }

  if (!trialEndDate) {
    trialEndDate = new Date(now.getTime() + trialDays * 24 * 60 * 60 * 1000);
  }

  // 3. Price & Currency Detection
  let price = matchedDirectoryItem?.defaultPrice || 499.00;
  let currency = matchedDirectoryItem?.currency || '₹';
  let interval = matchedDirectoryItem?.interval || 'month';

  const priceMatch = clean.match(/([$€£₹]|(?:Rs\.?|INR))\s*([0-9,]+(?:\.[0-9]{2})?)\s*(?:\/|\s*per\s*)?(month|mo|year|yr|week)?/i) ||
                     clean.match(/([0-9,]+(?:\.[0-9]{2})?)\s*(USD|EUR|GBP|INR|Rs\.?|₹)\s*(?:\/|\s*per\s*)?(month|mo|year|yr|week)?/i);

  if (priceMatch) {
    if (priceMatch[1] && isNaN(priceMatch[1].replace(/,/g, ''))) {
      const token = priceMatch[1].trim();
      currency = /^(Rs\.?|INR|₹)$/i.test(token) ? '₹' : token;
      price = parseFloat(priceMatch[2].replace(/,/g, ''));
      if (priceMatch[3]) {
        interval = priceMatch[3].toLowerCase().startsWith('y') ? 'year' : 'month';
      }
    } else if (priceMatch[2] && isNaN(priceMatch[2])) {
      price = parseFloat(priceMatch[1].replace(/,/g, ''));
      const token = priceMatch[2].trim();
      if (/^(INR|Rs\.?|₹)$/i.test(token)) {
        currency = '₹';
      } else if (token === 'USD') {
        currency = '$';
      } else if (token === 'EUR') {
        currency = '€';
      } else if (token === 'GBP') {
        currency = '£';
      } else {
        currency = '₹';
      }
      if (priceMatch[3]) {
        interval = priceMatch[3].toLowerCase().startsWith('y') ? 'year' : 'month';
      }
    }
  }

  // 4. Calculate Kill Switch Date (Buffer before trial expires)
  const killSwitchDate = new Date(trialEndDate.getTime() - bufferHours * 60 * 60 * 1000);
  // If buffer puts it before now, set to 1 hour from now or halfway through
  if (killSwitchDate <= now) {
    killSwitchDate.setTime(Math.max(now.getTime() + 60 * 60 * 1000, trialEndDate.getTime() - 2 * 60 * 60 * 1000));
  }

  // Direct cancellation link fallback
  const directCancelUrl = matchedDirectoryItem?.directCancelUrl || `https://www.google.com/search?q=how+to+cancel+${encodeURIComponent(serviceName)}+subscription`;

  return {
    serviceName,
    matchedDirectoryItem,
    trialDays,
    trialEndDate: trialEndDate.toISOString(),
    killSwitchDate: killSwitchDate.toISOString(),
    bufferHours,
    price,
    currency,
    interval,
    directCancelUrl,
    darkPatternNotes: matchedDirectoryItem?.darkPatternNotes || 'Watch out for retention discounts and multi-step confirmation screens.',
    steps: matchedDirectoryItem?.steps || [
      `Go to ${serviceName} Account / Billing settings`,
      'Locate active subscriptions or trials',
      'Select Cancel and confirm through all screens'
    ],
    confidence: matchedDirectoryItem ? 'High (Verified Service)' : 'Heuristic'
  };
}
