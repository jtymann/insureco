const t = (label, date, done = true) => ({ label, date, done });

const claimsData = [
  { id: 'CLM-1001', type: 'Auto Collision', dateFiled: '2026-11-28', amount: 4850, status: 'Open', description: 'Rear-end collision at intersection.',
    timeline: [t('Claim filed', '2026-11-28'), t('Adjuster assigned', '2026-11-29'), t('Inspection', 'Pending', false), t('Decision', 'Pending', false)] },
  { id: 'CLM-1002', type: 'Home Water Damage', dateFiled: '2026-11-15', amount: 12400, status: 'In Review', description: 'Burst pipe in kitchen.',
    timeline: [t('Claim filed', '2026-11-15'), t('Adjuster assigned', '2026-11-16'), t('Inspection completed', '2026-11-20'), t('Decision', 'Pending', false)] },
  { id: 'CLM-1003', type: 'Auto Glass', dateFiled: '2026-10-30', amount: 620, status: 'Approved', description: 'Cracked windshield.',
    timeline: [t('Claim filed', '2026-10-30'), t('Reviewed', '2026-11-01'), t('Approved', '2026-11-03'), t('Payment issued', '2026-11-05')] },
  { id: 'CLM-1004', type: 'Theft', dateFiled: '2026-10-12', amount: 2300, status: 'Approved', description: 'Stolen bicycle and equipment.',
    timeline: [t('Claim filed', '2026-10-12'), t('Police report received', '2026-10-14'), t('Approved', '2026-10-22'), t('Payment issued', '2026-10-25')] },
  { id: 'CLM-1005', type: 'Auto Theft', dateFiled: '2026-12-02', amount: 18900, status: 'In Review', description: 'Vehicle stolen from parking lot.',
    timeline: [t('Claim filed', '2026-12-02'), t('Police report received', '2026-12-03'), t('Investigation', '2026-12-05'), t('Decision', 'Pending', false)] },
  { id: 'CLM-1006', type: 'Home Fire', dateFiled: '2026-12-08', amount: 31500, status: 'Open', description: 'Kitchen fire damage.',
    timeline: [t('Claim filed', '2026-12-08'), t('Adjuster assigned', 'Pending', false), t('Inspection', 'Pending', false), t('Decision', 'Pending', false)] },
  { id: 'CLM-1007', type: 'Medical', dateFiled: '2026-09-20', amount: 1750, status: 'Approved', description: 'Emergency room visit.',
    timeline: [t('Claim filed', '2026-09-20'), t('Documents verified', '2026-09-24'), t('Approved', '2026-09-30'), t('Payment issued', '2026-10-03')] },
  { id: 'CLM-1008', type: 'Travel', dateFiled: '2026-11-05', amount: 940, status: 'Denied', description: 'Trip cancellation, uncovered reason.',
    timeline: [t('Claim filed', '2026-11-05'), t('Reviewed', '2026-11-09'), t('Denied', '2026-11-12')] },
];

export default claimsData;
