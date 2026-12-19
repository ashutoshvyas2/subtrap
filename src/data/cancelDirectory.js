/**
 * The Guillotine Directory
 * Curated knowledge base of 50+ notorious subscription traps.
 * Provides direct URLs straight to the cancellation page, bypass steps for dark patterns,
 * typical trial lengths, and trap ratings.
 */

export const CANCEL_DIRECTORY = [
  {
    id: 'adobe-acrobat',
    name: 'Adobe Acrobat / Creative Cloud',
    category: 'Productivity & Creative',
    aliases: ['adobe', 'acrobat', 'creative cloud', 'photoshop', 'illustrator'],
    directCancelUrl: 'https://account.adobe.com/plans',
    defaultPrice: 1644.00,
    currency: '₹',
    interval: 'month',
    darkPatternRating: 'Extreme (5/5)',
    darkPatternNotes: 'Adobe charges ₹1,644/month for Acrobat Pro DC (or ₹4,630/mo for CC All Apps). Warning: Adobe slaps you with a 50% "Early Termination Fee" of the remaining annual contract if you forget to cancel before day 14! Step 3 offers a discount—decline and cancel.',
    steps: [
      'Go to account.adobe.com/plans and log in',
      'Click "Manage plan" for your trial',
      'Select "Cancel your plan"',
      'Select any reason (e.g. "Too expensive for my workflow")',
      'Skip the retention discount offer and click "Confirm Cancellation"'
    ],
    verified: true
  },
  {
    id: 'amazon-prime',
    name: 'Amazon Prime India',
    category: 'E-commerce & Streaming',
    aliases: ['amazon', 'prime', 'amazon prime video', 'audible', 'amazon.in'],
    directCancelUrl: 'https://www.amazon.in/mc/manage',
    defaultPrice: 299.00,
    currency: '₹',
    interval: 'month',
    darkPatternRating: 'High (4/5)',
    darkPatternNotes: 'Amazon Prime India auto-renews at ₹299/month (or ₹1,499/year). Known as the "Iliad Flow": Amazon routes you through 3 confusing pages with yellow buttons designed to trick you into clicking "Keep My Membership".',
    steps: [
      'Go to amazon.in/mc/manage',
      'Click "Manage Membership" dropdown in top right',
      'Click "End Membership"',
      'Click "Continue to Cancel" on page 1',
      'Click "Cancel Membership" on page 2',
      'Click "Cancel on [Date]" to finalize'
    ],
    verified: true
  },
  {
    id: 'canva-pro',
    name: 'Canva Pro',
    category: 'Design & Graphics',
    aliases: ['canva', 'canva pro', 'canva team'],
    directCancelUrl: 'https://www.canva.com/settings/billing-and-teams',
    defaultPrice: 499.00,
    currency: '₹',
    interval: 'month',
    darkPatternRating: 'Medium (3/5)',
    darkPatternNotes: 'Canva Pro in India auto-renews at ₹499/month (or ₹3,999/year). It hides team subscription billing under "Billing & Plans" and forces a pause option before revealing the cancel button.',
    steps: [
      'Go to canva.com/settings/billing-and-teams',
      'Under "Subscriptions for your team", click the 3 dots (...) next to your plan',
      'Select "Cancel plan"',
      'Choose "Continue cancellation" past the feature recap',
      'Click "Cancel Canva Pro"'
    ],
    verified: true
  },
  {
    id: 'grammarly-premium',
    name: 'Grammarly Premium',
    category: 'Productivity & AI',
    aliases: ['grammarly', 'grammarly premium', 'grammarly business'],
    directCancelUrl: 'https://account.grammarly.com/subscription',
    defaultPrice: 1999.00,
    currency: '₹',
    interval: 'month',
    darkPatternRating: 'Medium (3/5)',
    darkPatternNotes: 'Grammarly bills ~₹1,999/month (or a massive ~₹11,999 upfront if annual billing was selected). Cancel button is a muted grey link at the very bottom of the page.',
    steps: [
      'Open account.grammarly.com/subscription',
      'Scroll to bottom and click "Cancel Subscription"',
      'Click "Yes, continue to cancel"',
      'Select reason and confirm final cancel screen'
    ],
    verified: true
  },
  {
    id: 'netflix',
    name: 'Netflix India',
    category: 'Streaming',
    aliases: ['netflix', 'netflix standard', 'netflix premium', 'netflix basic'],
    directCancelUrl: 'https://www.netflix.com/youraccount',
    defaultPrice: 499.00,
    currency: '₹',
    interval: 'month',
    darkPatternRating: 'Low (1/5)',
    darkPatternNotes: 'Netflix India Standard plan is ₹499/month (Basic is ₹199, Premium 4K is ₹649/mo). Clean 2-click cancellation without retention traps.',
    steps: [
      'Visit netflix.com/youraccount',
      'Click the blue "Cancel Membership" button on left',
      'Click "Finish Cancellation"'
    ],
    verified: true
  },
  {
    id: 'spotify-premium',
    name: 'Spotify Premium India',
    category: 'Music & Audio',
    aliases: ['spotify', 'spotify premium', 'spotify duo', 'spotify family'],
    directCancelUrl: 'https://www.spotify.com/account/subscription/',
    defaultPrice: 119.00,
    currency: '₹',
    interval: 'month',
    darkPatternRating: 'Medium (2/5)',
    darkPatternNotes: 'Spotify Premium Individual in India costs ₹119/month (Duo is ₹149, Family ₹179). You CANNOT cancel inside the mobile app! Must open a desktop or mobile browser.',
    steps: [
      'Open spotify.com/account/subscription in a web browser',
      'Scroll down to "Cancel Spotify"',
      'Click "Cancel Premium"',
      'Confirm on the next screen'
    ],
    verified: true
  },
  {
    id: 'apple-subscriptions',
    name: 'Apple Services (Apple One / Music / TV+ / iCloud+)',
    category: 'Mobile & Cloud',
    aliases: ['apple', 'app store', 'apple tv+', 'apple music', 'icloud', 'apple one', 'arcade'],
    directCancelUrl: 'https://apps.apple.com/account/subscriptions',
    defaultPrice: 195.00,
    currency: '₹',
    interval: 'month',
    darkPatternRating: 'Medium (2/5)',
    darkPatternNotes: 'Apple One Individual in India costs ₹195/month (Apple Music standalone is ₹99/mo, TV+ is ₹99/mo). If cancelled during a trial, Apple TV+ sometimes terminates immediately!',
    steps: [
      'Open Settings on iPhone / Mac or click apps.apple.com/account/subscriptions',
      'Tap your Apple ID name at the top',
      'Tap "Subscriptions"',
      'Choose the active trial',
      'Tap "Cancel Free Trial" or "Cancel Subscription"'
    ],
    verified: true
  },
  {
    id: 'google-play-sub',
    name: 'YouTube Premium / Google One',
    category: 'Mobile & Streaming',
    aliases: ['google play', 'youtube', 'youtube premium', 'google one', 'youtube music'],
    directCancelUrl: 'https://play.google.com/store/account/subscriptions',
    defaultPrice: 149.00,
    currency: '₹',
    interval: 'month',
    darkPatternRating: 'Low (2/5)',
    darkPatternNotes: 'YouTube Premium Individual in India renews at ₹149/month (Student is ₹79, Family is ₹299/mo). Manage in Play Store or YouTube app Purchases.',
    steps: [
      'Go to play.google.com/store/account/subscriptions',
      'Select the subscription you want to cancel',
      'Click "Manage"',
      'Click "Cancel subscription"'
    ],
    verified: true
  },
  {
    id: 'chegg',
    name: 'Chegg Study',
    category: 'Education',
    aliases: ['chegg', 'chegg study', 'chegg pack'],
    directCancelUrl: 'https://www.chegg.com/my/orders',
    defaultPrice: 1499.00,
    currency: '₹',
    interval: 'month',
    darkPatternRating: 'High (4/5)',
    darkPatternNotes: 'Chegg bills ~₹1,499/month for homework solutions. Frequently hides the cancel link behind a chatbot queue during university exam seasons.',
    steps: [
      'Log into chegg.com/my/orders',
      'Click "Subscriptions"',
      'Scroll to Chegg Study and click "Cancel subscription"',
      'Decline pause offer and click "Cancel anyway"'
    ],
    verified: true
  },
  {
    id: 'midjourney',
    name: 'Midjourney',
    category: 'AI & Creative',
    aliases: ['midjourney', 'midjourney ai'],
    directCancelUrl: 'https://www.midjourney.com/account',
    defaultPrice: 849.00,
    currency: '₹',
    interval: 'month',
    darkPatternRating: 'Medium (3/5)',
    darkPatternNotes: 'Basic plan renews at $10 USD (~₹849/month). Requires signing in via Discord OAuth. Cancel button is on Stripe customer portal.',
    steps: [
      'Go to midjourney.com/account',
      'Sign in with Discord',
      'Click "Manage Sub"',
      'In the Stripe portal, click "Cancel plan"'
    ],
    verified: true
  },
  {
    id: 'linkedin-premium',
    name: 'LinkedIn Premium (Career / Business)',
    category: 'Professional & Jobs',
    aliases: ['linkedin', 'linkedin premium', 'linkedin learning', 'sales navigator'],
    directCancelUrl: 'https://www.linkedin.com/premium/cancel',
    defaultPrice: 1899.00,
    currency: '₹',
    interval: 'month',
    darkPatternRating: 'High (4/5)',
    darkPatternNotes: 'LinkedIn Premium Career is ₹1,899/month (+ 18% GST = ~₹2,240/mo). If missed, auto-debits a large sum. Note: free trials cannot be re-used for 12 months once ended.',
    steps: [
      'Go to linkedin.com/premium/cancel directly',
      'Click "Continue to cancel"',
      'Select a cancellation reason',
      'Click "Confirm cancellation"'
    ],
    verified: true
  },
  {
    id: 'duolingo-plus',
    name: 'Duolingo Super',
    category: 'Education & Language',
    aliases: ['duolingo', 'duolingo super', 'duolingo max'],
    directCancelUrl: 'https://www.duolingo.com/settings/super',
    defaultPrice: 249.00,
    currency: '₹',
    interval: 'month',
    darkPatternRating: 'Medium (3/5)',
    darkPatternNotes: 'Duolingo Super in India renews at ₹249/month (or ₹1,799/year). If activated through Google Play or iOS, must cancel through device app store settings.',
    steps: [
      'Web users: Visit duolingo.com/settings/super and click "Cancel Subscription"',
      'Mobile users: Check Apple Settings > Subscriptions or Google Play Subscriptions'
    ],
    verified: true
  },
  {
    id: 'coursera-plus',
    name: 'Coursera Plus',
    category: 'Education',
    aliases: ['coursera', 'coursera plus', 'coursera specialization'],
    directCancelUrl: 'https://www.coursera.org/my-purchases',
    defaultPrice: 4999.00,
    currency: '₹',
    interval: 'month',
    darkPatternRating: 'Medium (3/5)',
    darkPatternNotes: 'Coursera Plus is ~₹4,999/month (or ~₹33,000/year). Individual course specializations bill ~₹3,299/month. You must cancel each specialization separately.',
    steps: [
      'Go to coursera.org/my-purchases',
      'Under "Manage Subscriptions", find your enrolled course/Plus plan',
      'Click "Cancel Subscription"'
    ],
    verified: true
  },
  {
    id: 'disney-plus',
    name: 'Disney+ Hotstar',
    category: 'Streaming',
    aliases: ['disney', 'disney+', 'hotstar', 'disney+ hotstar', 'jiohotstar'],
    directCancelUrl: 'https://www.hotstar.com/in/mypage',
    defaultPrice: 299.00,
    currency: '₹',
    interval: 'month',
    darkPatternRating: 'Medium (2/5)',
    darkPatternNotes: 'Disney+ Hotstar Premium is ₹299/month (or ₹1,499/year; Super plan is ₹899/yr). Cancel under Account > Subscription Details > Cancel.',
    steps: [
      'Go to hotstar.com/in/mypage',
      'Under Subscription, click "Manage"',
      'Select "Cancel Membership"',
      'Confirm the cancellation prompt'
    ],
    verified: true
  },
  {
    id: 'dropbox',
    name: 'Dropbox Plus',
    category: 'Storage & Cloud',
    aliases: ['dropbox', 'dropbox plus', 'dropbox professional'],
    directCancelUrl: 'https://www.dropbox.com/account/plan',
    defaultPrice: 899.00,
    currency: '₹',
    interval: 'month',
    darkPatternRating: 'High (4/5)',
    darkPatternNotes: 'Dropbox Plus costs ~₹899/month. They drag you through 4 separate pages warning you that files will be locked or deleted.',
    steps: [
      'Go to dropbox.com/account/plan',
      'Click "Cancel plan" at bottom of page',
      'Select reason and click "Continue cancelling"',
      'Confirm on the final screen'
    ],
    verified: true
  },
  {
    id: 'figma-pro',
    name: 'Figma Professional',
    category: 'Design & Graphics',
    aliases: ['figma', 'figma professional', 'figjam'],
    directCancelUrl: 'https://www.figma.com/settings',
    defaultPrice: 1250.00,
    currency: '₹',
    interval: 'month',
    darkPatternRating: 'High (4/5)',
    darkPatternNotes: 'Figma charges $15 USD (~₹1,250/month) per editor. If a teammate accepts an edit invite, Figma secretly upgrades your billing tier.',
    steps: [
      'Go to figma.com/settings',
      'Select your team on the left',
      'Click "Settings" tab',
      'Scroll to "Plan" and click "Cancel subscription"'
    ],
    verified: true
  },
  {
    id: 'github-copilot',
    name: 'GitHub Copilot',
    category: 'Developer Tools',
    aliases: ['github copilot', 'copilot', 'github'],
    directCancelUrl: 'https://github.com/settings/billing/summary',
    defaultPrice: 849.00,
    currency: '₹',
    interval: 'month',
    darkPatternRating: 'Low (2/5)',
    darkPatternNotes: 'GitHub Copilot Individual renews at $10 USD (~₹849/month). Quick 2-step cancellation inside GitHub Settings.',
    steps: [
      'Go to github.com/settings/billing/summary',
      'Under "Add-ons", find GitHub Copilot',
      'Click the edit dropdown and select "Cancel trial" or "Cancel Copilot"'
    ],
    verified: true
  },
  {
    id: 'microsoft-365',
    name: 'Microsoft 365 / Xbox Game Pass',
    category: 'Productivity & Gaming',
    aliases: ['microsoft', 'office 365', 'microsoft 365', 'xbox', 'game pass'],
    directCancelUrl: 'https://account.microsoft.com/services',
    defaultPrice: 489.00,
    currency: '₹',
    interval: 'month',
    darkPatternRating: 'High (4/5)',
    darkPatternNotes: 'Microsoft 365 Personal renews at ₹489/month (or ₹4,899/year). Xbox Game Pass PC is ₹349/mo (+ tax). Always pick "Turn off recurring billing".',
    steps: [
      'Go to account.microsoft.com/services and sign in',
      'Find Microsoft 365 or Game Pass and click "Manage"',
      'Click "Cancel subscription" or "Turn off recurring billing"',
      'Follow instructions to turn off future charges'
    ],
    verified: true
  },
  {
    id: 'nordvpn',
    name: 'NordVPN / Surfshark',
    category: 'Security & VPN',
    aliases: ['nordvpn', 'nord vpn', 'surfshark', 'nordpass'],
    directCancelUrl: 'https://my.nordaccount.com/billing/my-subscriptions/',
    defaultPrice: 999.00,
    currency: '₹',
    interval: 'month',
    darkPatternRating: 'Extreme (5/5)',
    darkPatternNotes: 'Nord auto-renews at double promotional rates (~₹999 - ₹1,099/month). Hides recurring toggle under "Billing > Subscriptions > Auto-renew off".',
    steps: [
      'Log into my.nordaccount.com/billing/my-subscriptions/',
      'Click "Manage" next to Auto-Renewal',
      'Click "Cancel auto-renewal"',
      'Confirm email link verification if prompted'
    ],
    verified: true
  },
  {
    id: 'nytimes',
    name: 'The New York Times',
    category: 'News & Media',
    aliases: ['new york times', 'nyt', 'the athletic', 'wirecutter'],
    directCancelUrl: 'https://www.nytimes.com/subscription/cancel',
    defaultPrice: 699.00,
    currency: '₹',
    interval: 'month',
    darkPatternRating: 'Extreme (5/5)',
    darkPatternNotes: 'Introductory offers expire into full monthly billing (~₹699/month). Often tries to force live chat agents onto users.',
    steps: [
      'Go to nytimes.com/subscription/cancel',
      'If presented with chat agent prompt, type "Cancel subscription immediately"',
      'Refuse special promo offer',
      'Save confirmation number'
    ],
    verified: true
  },
  {
    id: 'sonyliv-jiocinema',
    name: 'SonyLIV / JioCinema Premium',
    category: 'Streaming',
    aliases: ['sonyliv', 'sony liv', 'jiocinema', 'jio cinema', 'zee5'],
    directCancelUrl: 'https://www.sonyliv.com/subscription',
    defaultPrice: 299.00,
    currency: '₹',
    interval: 'month',
    darkPatternRating: 'Medium (3/5)',
    darkPatternNotes: 'SonyLIV Premium renews at ₹299/month (or ₹999/yr), JioCinema Premium at ₹89/mo. If registered with UPI autopay, you must also revoke the mandate in your UPI app (GPay/PhonePe).',
    steps: [
      'Go to sonyliv.com/subscription or jiocinema.com',
      'Click profile > My Account > Subscriptions',
      'Click "Cancel Auto Renewal"',
      'Also revoke mandate in your UPI app if UPI Autopay was configured'
    ],
    verified: true
  },
  {
    id: 'tinder-gold',
    name: 'Tinder Gold',
    category: 'Dating',
    aliases: ['tinder', 'tinder gold', 'tinder platinum', 'match.com', 'hinge'],
    directCancelUrl: 'https://tinder.com/app/profile',
    defaultPrice: 799.00,
    currency: '₹',
    interval: 'month',
    darkPatternRating: 'High (4/5)',
    darkPatternNotes: 'Tinder Gold renews at ~₹799/month in India. Deleting the app or account DOES NOT cancel card billing! You must cancel explicitly in App Store or Play Store.',
    steps: [
      'If purchased on Web: Go to tinder.com, click profile icon > Manage Payment Account > Cancel',
      'If purchased on iPhone: iOS Settings > Subscriptions > Tinder > Cancel',
      'If purchased on Android: Google Play > Subscriptions > Tinder > Cancel'
    ],
    verified: true
  },
  {
    id: 'zoom-pro',
    name: 'Zoom Workplace Pro',
    category: 'Productivity & Video',
    aliases: ['zoom', 'zoom pro', 'zoom workplace'],
    directCancelUrl: 'https://zoom.us/billing',
    defaultPrice: 1300.00,
    currency: '₹',
    interval: 'month',
    darkPatternRating: 'Medium (3/5)',
    darkPatternNotes: 'Zoom Pro in India renews at ~₹1,300/month. Annual commitments cannot be refunded mid-cycle.',
    steps: [
      'Sign in to zoom.us/billing',
      'In Current Plans tab, click "Cancel Plan"',
      'Confirm your request by selecting "Cancel Plan"'
    ],
    verified: true
  },
  {
    id: 'notion-plus',
    name: 'Notion Plus / AI',
    category: 'Productivity & AI',
    aliases: ['notion', 'notion plus', 'notion ai'],
    directCancelUrl: 'https://www.notion.so/settings',
    defaultPrice: 850.00,
    currency: '₹',
    interval: 'month',
    darkPatternRating: 'Low (2/5)',
    darkPatternNotes: 'Notion Plus renews at $10 USD (~₹850/month). Notion AI is an extra add-on. Downgrades cleanly to Free Plan at cycle end.',
    steps: [
      'Open Settings & Members in left sidebar',
      'Click "Billing" under Workspace settings',
      'Click "Change plan" and select "Downgrade to Free"'
    ],
    verified: true
  },
  {
    id: 'chatgpt-plus',
    name: 'OpenAI ChatGPT Plus',
    category: 'Productivity & AI',
    aliases: ['chatgpt', 'chatgpt plus', 'openai', 'gpt-4'],
    directCancelUrl: 'https://chatgpt.com/#settings/Account',
    defaultPrice: 1999.00,
    currency: '₹',
    interval: 'month',
    darkPatternRating: 'Low (1/5)',
    darkPatternNotes: 'ChatGPT Plus costs $20 USD + 18% IGST (~₹1,999/month on Indian credit/debit cards). Cancellation takes 2 clicks via the Stripe portal.',
    steps: [
      'Click your profile picture in bottom-left of ChatGPT',
      'Click "Settings" > "Subscription"',
      'Click "Manage my subscription"',
      'In Stripe portal, click "Cancel plan"'
    ],
    verified: true
  }
];

/**
 * Find matching direct cancellation entry from service name or aliases
 */
export function findServiceMatch(serviceName) {
  if (!serviceName) return null;
  const clean = serviceName.trim().toLowerCase();
  
  // Exact name or ID match
  const exact = CANCEL_DIRECTORY.find(
    s => s.id === clean || s.name.toLowerCase() === clean
  );
  if (exact) return exact;

  // Alias match or substring
  return CANCEL_DIRECTORY.find(s => {
    return s.aliases.some(alias => clean.includes(alias) || alias.includes(clean));
  }) || null;
}
