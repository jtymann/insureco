export const claimStatuses = ['Submitted', 'In Review', 'Approved', 'Paid', 'Denied'];

export const claims = [
  {
    id: 'CLM-1001', policyId: 'POL-2024-001', type: 'Auto', description: 'Rear-end collision in parking lot', status: 'In Review', amount: 3200, filedDate: '2024-11-02',
    timeline: [
      { status: 'Submitted', date: '2024-11-02', note: 'Claim received' },
      { status: 'In Review', date: '2024-11-04', note: 'Adjuster assigned' },
    ],
  },
  {
    id: 'CLM-1002', policyId: 'POL-2024-002', type: 'Home', description: 'Water damage from burst pipe', status: 'Paid', amount: 8750, filedDate: '2024-08-14',
    timeline: [
      { status: 'Submitted', date: '2024-08-14', note: 'Claim received' },
      { status: 'In Review', date: '2024-08-16', note: 'Inspection scheduled' },
      { status: 'Approved', date: '2024-08-25', note: 'Coverage confirmed' },
      { status: 'Paid', date: '2024-09-01', note: 'Payment issued' },
    ],
  },
  {
    id: 'CLM-1003', policyId: 'POL-2024-007', type: 'Auto', description: 'Cracked windshield from road debris', status: 'Approved', amount: 450, filedDate: '2024-11-20',
    timeline: [
      { status: 'Submitted', date: '2024-11-20', note: 'Claim received' },
      { status: 'In Review', date: '2024-11-21', note: 'Photos reviewed' },
      { status: 'Approved', date: '2024-11-25', note: 'Repair authorized' },
    ],
  },
  {
    id: 'CLM-1004', policyId: 'POL-2024-002', type: 'Home', description: 'Hail damage to roof', status: 'Submitted', amount: 12400, filedDate: '2024-12-03',
    timeline: [{ status: 'Submitted', date: '2024-12-03', note: 'Claim received' }],
  },
  {
    id: 'CLM-1005', policyId: 'POL-2023-014', type: 'Auto', description: 'Side mirror damage', status: 'Denied', amount: 280, filedDate: '2024-02-10',
    timeline: [
      { status: 'Submitted', date: '2024-02-10', note: 'Claim received' },
      { status: 'In Review', date: '2024-02-12', note: 'Under review' },
      { status: 'Denied', date: '2024-02-20', note: 'Below deductible' },
    ],
  },
  {
    id: 'CLM-1006', policyId: 'POL-2024-005', type: 'Umbrella', description: 'Liability claim, guest injury', status: 'In Review', amount: 21000, filedDate: '2024-10-09',
    timeline: [
      { status: 'Submitted', date: '2024-10-09', note: 'Claim received' },
      { status: 'In Review', date: '2024-10-15', note: 'Legal review in progress' },
    ],
  },
  {
    id: 'CLM-1007', policyId: 'POL-2024-001', type: 'Auto', description: 'Stolen catalytic converter', status: 'Paid', amount: 1900, filedDate: '2024-06-22',
    timeline: [
      { status: 'Submitted', date: '2024-06-22', note: 'Claim received' },
      { status: 'In Review', date: '2024-06-24', note: 'Police report verified' },
      { status: 'Approved', date: '2024-07-02', note: 'Coverage confirmed' },
      { status: 'Paid', date: '2024-07-08', note: 'Payment issued' },
    ],
  },
  {
    id: 'CLM-1008', policyId: 'POL-2024-004', type: 'Life', description: 'Accelerated benefit inquiry', status: 'Submitted', amount: 5000, filedDate: '2024-12-05',
    timeline: [{ status: 'Submitted', date: '2024-12-05', note: 'Claim received' }],
  },
];
