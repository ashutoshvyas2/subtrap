import { parseTrialConfirmation } from '../src/utils/parser.js';
import { buildGoogleCalendarUrl } from '../src/utils/calendar.js';
import { CANCEL_DIRECTORY, findServiceMatch } from '../src/data/cancelDirectory.js';
import { SAMPLE_PRESETS } from '../src/data/samplePresets.js';

let passed = 0;
let failed = 0;

function assert(condition, message) {
  if (condition) {
    console.log(`  ✓ PASS: ${message}`);
    passed++;
  } else {
    console.error(`  ✗ FAIL: ${message}`);
    failed++;
  }
}

console.log('=== 1. Testing Guillotine Directory Integrity ===');
assert(CANCEL_DIRECTORY.length >= 20, `Directory contains ${CANCEL_DIRECTORY.length} services (>= 20)`);
const allHaveUrls = CANCEL_DIRECTORY.every(s => s.directCancelUrl && s.directCancelUrl.startsWith('https://'));
assert(allHaveUrls, 'All directory services have valid HTTPS direct cancellation URLs');
const allHaveDarkPatterns = CANCEL_DIRECTORY.every(s => s.darkPatternNotes && s.darkPatternNotes.length > 10);
assert(allHaveDarkPatterns, 'All directory services have dark pattern bypass intel');

console.log('\n=== 2. Testing Heuristic Parser on Sample Presets ===');
for (const preset of SAMPLE_PRESETS) {
  const result = parseTrialConfirmation(preset.rawText, 24);
  assert(result !== null, `Parsed preset "${preset.title}" successfully`);
  assert(result.trialDays > 0, `Detected trial days: ${result.trialDays} days`);
  assert(result.currency === '₹', `Detected currency is Indian Rupee (₹)`);
  assert(result.price > 0, `Detected price: ${result.currency}${result.price}`);
  assert(result.killSwitchDate !== null, `Computed Kill Switch Date: ${result.killSwitchDate}`);
  assert(new Date(result.killSwitchDate) < new Date(result.trialEndDate), 'Kill switch date is properly set before trial renewal');
}

console.log('\n=== 3. Testing 1-Click Google Calendar Generator ===');
const sampleTrial = parseTrialConfirmation(SAMPLE_PRESETS[0].rawText, 24);
const gcalUrl = buildGoogleCalendarUrl(sampleTrial);
const parsedUrl = new URL(gcalUrl);
assert(parsedUrl.searchParams.get('text').includes('CANCEL'), 'Contains alert title in URL text parameter');


console.log('\n=== 4. Testing Service Matching Utility ===');
const adobeMatch = findServiceMatch('adobe acrobat dc');
assert(adobeMatch && adobeMatch.id === 'adobe-acrobat', 'Matches "adobe acrobat dc" to adobe-acrobat');
const netflixMatch = findServiceMatch('Netflix');
assert(netflixMatch && netflixMatch.id === 'netflix', 'Matches "Netflix" to netflix');

console.log(`\n================================`);
console.log(`Results: ${passed} passed, ${failed} failed`);
if (failed > 0) process.exit(1);
console.log('ALL VERIFICATION CHECKS PASSED!');
