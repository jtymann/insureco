export const claimStatuses = ['Open', 'In Review', 'Approved', 'Closed'];

const step = (label, date, state) => ({ label, date, state });

export const claims = [
  {
    id: 'CLM-2001', policyId: 'POL-1001', policyName: '2021 Toyota Camry', type: 'Auto', status: 'Open',
    filedDate: '2025-11-28', amount: 3200, description: 'Rear-end collision at a stoplight; bumper and trunk damage.',
    timeline: [step('Claim filed', '2025-11-28', 'complete'), step('Adjuster assigned', '2025-11-30', 'current'), step('Damage assessment', null, 'upcoming'), step('Settlement', null, 'upcoming')],
  },
  {
    id: 'CLM-2002', policyId: 'POL-1003', policyName: '412 Maple Street', type: 'Home', status: 'In Review',
    filedDate: '2025-11-10', amount: 12800, description: 'Burst pipe in upstairs bathroom caused ceiling and floor damage.',
    timeline: [step('Claim filed', '2025-11-10', 'complete'), step('Adjuster assigned', '2025-11-12', 'complete'), step('Damage assessment', '2025-11-18', 'current'), step('Settlement', null, 'upcoming')],
  },
  {
    id: 'CLM-2003', policyId: 'POL-1002', policyName: '2019 Ford F-150', type: 'Auto', status: 'Approved',
    filedDate: '2025-10-22', amount: 780, description: 'Cracked windshield from road debris.',
    timeline: [step('Claim filed', '2025-10-22', 'complete'), step('Adjuster assigned', '2025-10-23', 'complete'), step('Damage assessment', '2025-10-25', 'complete'), step('Settlement', '2025-10-30', 'current')],
  },
  {
    id: 'CLM-2004', policyId: 'POL-1006', policyName: 'Downtown Apartment', type: 'Renters', status: 'Closed',
    filedDate: '2025-08-04', amount: 1450, description: 'Stolen laptop and bicycle from a locked storage unit.',
    timeline: [step('Claim filed', '2025-08-04', 'complete'), step('Adjuster assigned', '2025-08-05', 'complete'), step('Damage assessment', '2025-08-09', 'complete'), step('Settlement', '2025-08-20', 'complete')],
  },
  {
    id: 'CLM-2005', policyId: 'POL-1003', policyName: '412 Maple Street', type: 'Home', status: 'Closed',
    filedDate: '2025-06-15', amount: 5400, description: 'Hail damage to roof shingles.',
    timeline: [step('Claim filed', '2025-06-15', 'complete'), step('Adjuster assigned', '2025-06-17', 'complete'), step('Damage assessment', '2025-06-21', 'complete'), step('Settlement', '2025-07-08', 'complete')],
  },
  {
    id: 'CLM-2006', policyId: 'POL-1001', policyName: '2021 Toyota Camry', type: 'Auto', status: 'In Review',
    filedDate: '2025-11-02', amount: 2150, description: 'Side mirror and door scrape in a parking lot.',
    timeline: [step('Claim filed', '2025-11-02', 'complete'), step('Adjuster assigned', '2025-11-04', 'complete'), step('Damage assessment', '2025-11-12', 'current'), step('Settlement', null, 'upcoming')],
  },
  {
    id: 'CLM-2007', policyId: 'POL-1007', policyName: 'Personal Umbrella', type: 'Umbrella', status: 'Open',
    filedDate: '2025-12-03', amount: 25000, description: 'Liability claim following a guest injury at the insured property.',
    timeline: [step('Claim filed', '2025-12-03', 'current'), step('Adjuster assigned', null, 'upcoming'), step('Damage assessment', null, 'upcoming'), step('Settlement', null, 'upcoming')],
  },
  {
    id: 'CLM-2008', policyId: 'POL-1002', policyName: '2019 Ford F-150', type: 'Auto', status: 'Approved',
    filedDate: '2025-09-12', amount: 4100, description: 'Collision with a deer; front-end repair needed.',
    timeline: [step('Claim filed', '2025-09-12', 'complete'), step('Adjuster assigned', '2025-09-13', 'complete'), step('Damage assessment', '2025-09-18', 'complete'), step('Settlement', '2025-09-26', 'current')],
  },
];
