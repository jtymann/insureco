/**
 * Personal claims for /claims.
 * `timeline` is a custom status list. ProgressIndicator is not used.
 * A step date of "Pending" means that step has not happened yet (`done: false`).
 */
const step = (label, date, done = true) => ({ label, date, done });

export const claims = [
  {
    id: 'CLM-1001',
    type: 'Auto Collision',
    dateFiled: '2026-11-28',
    amount: 4850,
    status: 'Open',
    description: 'Rear-end collision at intersection.',
    timeline: [
      step('Claim filed', '2026-11-28'),
      step('Adjuster assigned', '2026-11-29'),
      step('Inspection', 'Pending', false),
      step('Decision', 'Pending', false),
    ],
  },
  {
    id: 'CLM-1002',
    type: 'Home Water Damage',
    dateFiled: '2026-11-15',
    amount: 12400,
    status: 'In Review',
    description: 'Burst pipe in kitchen.',
    timeline: [
      step('Claim filed', '2026-11-15'),
      step('Adjuster assigned', '2026-11-16'),
      step('Inspection completed', '2026-11-20'),
      step('Decision', 'Pending', false),
    ],
  },
  {
    id: 'CLM-1003',
    type: 'Auto Glass',
    dateFiled: '2026-10-30',
    amount: 620,
    status: 'Approved',
    description: 'Cracked windshield.',
    timeline: [
      step('Claim filed', '2026-10-30'),
      step('Reviewed', '2026-11-01'),
      step('Approved', '2026-11-03'),
      step('Payment issued', '2026-11-05'),
    ],
  },
  {
    id: 'CLM-1004',
    type: 'Theft',
    dateFiled: '2026-10-12',
    amount: 2300,
    status: 'Approved',
    description: 'Stolen bicycle and equipment.',
    timeline: [
      step('Claim filed', '2026-10-12'),
      step('Police report received', '2026-10-14'),
      step('Approved', '2026-10-22'),
      step('Payment issued', '2026-10-25'),
    ],
  },
  {
    id: 'CLM-1005',
    type: 'Auto Theft',
    dateFiled: '2026-12-02',
    amount: 18900,
    status: 'In Review',
    description: 'Vehicle stolen from parking lot.',
    timeline: [
      step('Claim filed', '2026-12-02'),
      step('Police report received', '2026-12-03'),
      step('Investigation', '2026-12-05'),
      step('Decision', 'Pending', false),
    ],
  },
  {
    id: 'CLM-1006',
    type: 'Home Fire',
    dateFiled: '2026-12-08',
    amount: 31500,
    status: 'Open',
    description: 'Kitchen fire damage.',
    timeline: [
      step('Claim filed', '2026-12-08'),
      step('Adjuster assigned', 'Pending', false),
      step('Inspection', 'Pending', false),
      step('Decision', 'Pending', false),
    ],
  },
  {
    id: 'CLM-1007',
    type: 'Medical',
    dateFiled: '2026-09-20',
    amount: 1750,
    status: 'Approved',
    description: 'Emergency room visit.',
    timeline: [
      step('Claim filed', '2026-09-20'),
      step('Documents verified', '2026-09-24'),
      step('Approved', '2026-09-30'),
      step('Payment issued', '2026-10-03'),
    ],
  },
  {
    id: 'CLM-1008',
    type: 'Travel',
    dateFiled: '2026-11-05',
    amount: 940,
    status: 'Denied',
    description: 'Trip cancellation, uncovered reason.',
    timeline: [
      step('Claim filed', '2026-11-05'),
      step('Reviewed', '2026-11-09'),
      step('Denied', '2026-11-12'),
    ],
  },
];
