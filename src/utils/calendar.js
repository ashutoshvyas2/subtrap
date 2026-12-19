/**
 * Generates formatted Google Calendar URL and standard .ICS iCalendar files
 */

function formatGCalDate(date) {
  return date.toISOString().replace(/-|:|\.\d\d\d/g, '');
}

/**
 * Builds a zero-auth, 1-click Google Calendar Template URL
 */
export function buildGoogleCalendarUrl(trial) {
  const killDate = new Date(trial.killSwitchDate);
  // Default event length: 30 minutes
  const endDate = new Date(killDate.getTime() + 30 * 60 * 1000);

  const startFormatted = formatGCalDate(killDate);
  const endFormatted = formatGCalDate(endDate);

  const title = `🚨 CANCEL ${trial.serviceName} Free Trial (SubTrap Alert)`;

  const descriptionLines = [
    `🛡️ SUBTRAP FREE-TRIAL AMNESIA SHIELD ALERT`,
    `--------------------------------------------------`,
    `⚠️ Your free trial is ending soon! Cancel now before you get charged.`,
    ``,
    `💳 Renewal Charge: ${trial.currency}${trial.price.toLocaleString('en-IN')} / ${trial.interval}`,
    `🔗 DIRECT CANCELLATION LINK:`,
    `${trial.directCancelUrl}`,
    ``,
    `⚠️ Dark Pattern Heads-up:`,
    `${trial.darkPatternNotes}`,
    ``,
    `📋 Recommended Cancellation Steps:`,
    ...trial.steps.map((s, idx) => `${idx + 1}. ${s}`),
    ``,
    `⚡ Generated with SubTrap ("Free-Trial Amnesia Shield")`
  ];

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: title,
    dates: `${startFormatted}/${endFormatted}`,
    details: descriptionLines.join('\n'),
    location: trial.directCancelUrl
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

/**
 * Generates and triggers download of a standard .ics iCalendar file
 * Works on Apple Calendar, Outlook, Android, macOS, and iOS
 */
export function downloadIcsFile(trial) {
  const killDate = new Date(trial.killSwitchDate);
  const endDate = new Date(killDate.getTime() + 30 * 60 * 1000);
  const now = new Date();

  const startStr = formatGCalDate(killDate);
  const endStr = formatGCalDate(endDate);
  const stampStr = formatGCalDate(now);

  const title = `🚨 CANCEL ${trial.serviceName} Free Trial (SubTrap Alert)`;
  const rawDesc = `SUBTRAP AMNESIA SHIELD: Cancel your free trial now before recurring billing charges you ${trial.currency}${trial.price.toLocaleString('en-IN')}/${trial.interval}.\\n\\nDIRECT CANCELLATION LINK: ${trial.directCancelUrl}\\n\\nDARK PATTERN WARNING: ${trial.darkPatternNotes}\\n\\nSTEPS:\\n${trial.steps.join('\\n')}`;

  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//SubTrap//Free-Trial Amnesia Shield//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:subtrap-${Date.now()}@subtrap.app`,
    `DTSTAMP:${stampStr}`,
    `DTSTART:${startStr}`,
    `DTEND:${endStr}`,
    `SUMMARY:${title}`,
    `DESCRIPTION:${rawDesc}`,
    `URL:${trial.directCancelUrl}`,
    'STATUS:CONFIRMED',
    // 2-hour advance alarm
    'BEGIN:VALARM',
    'TRIGGER:-PT2H',
    'ACTION:DISPLAY',
    `DESCRIPTION:Reminder: Cancel ${trial.serviceName} trial!`,
    'END:VALARM',
    // 15-minute final alarm
    'BEGIN:VALARM',
    'TRIGGER:-PT15M',
    'ACTION:DISPLAY',
    `DESCRIPTION:URGENT: Cancel ${trial.serviceName} now!`,
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR'
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', `Cancel-${trial.serviceName.replace(/[^a-zA-Z0-9]/g, '_')}-SubTrap.ics`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
