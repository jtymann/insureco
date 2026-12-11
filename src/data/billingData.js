export const billingSummary = {
  nextPayment: { amount: 213, dueDate: '2025-01-15', policyCount: 4 },
  autopayEnabled: true,
  yearToDatePaid: 2556,
};

export const upcomingPayments = [
  { id: 'UP-001', policyId: 'POL-2024-001', description: 'Auto Insurance', amount: 124, dueDate: '2025-01-15' },
  { id: 'UP-002', policyId: 'POL-2024-002', description: 'Home Insurance', amount: 89, dueDate: '2025-01-15' },
  { id: 'UP-003', policyId: 'POL-2024-004', description: 'Life Insurance', amount: 62, dueDate: '2025-01-20' },
  { id: 'UP-004', policyId: 'POL-2024-005', description: 'Umbrella Insurance', amount: 35, dueDate: '2025-02-01' },
];

export const paymentStatuses = ['Paid', 'Failed', 'Refunded'];

export const paymentHistory = [
  { id: 'PAY-0112', date: '2024-12-15', description: 'Auto Insurance', method: 'Visa ending 4242', amount: 124, status: 'Paid' },
  { id: 'PAY-0111', date: '2024-12-15', description: 'Home Insurance', method: 'Visa ending 4242', amount: 89, status: 'Paid' },
  { id: 'PAY-0110', date: '2024-12-01', description: 'Umbrella Insurance', method: 'Visa ending 4242', amount: 35, status: 'Paid' },
  { id: 'PAY-0109', date: '2024-11-20', description: 'Life Insurance', method: 'Bank account ending 8891', amount: 62, status: 'Paid' },
  { id: 'PAY-0108', date: '2024-11-15', description: 'Auto Insurance', method: 'Visa ending 4242', amount: 124, status: 'Failed' },
  { id: 'PAY-0107', date: '2024-11-15', description: 'Home Insurance', method: 'Visa ending 4242', amount: 89, status: 'Paid' },
  { id: 'PAY-0106', date: '2024-11-03', description: 'Auto Insurance (retry)', method: 'Bank account ending 8891', amount: 124, status: 'Paid' },
  { id: 'PAY-0105', date: '2024-10-20', description: 'Life Insurance', method: 'Bank account ending 8891', amount: 62, status: 'Paid' },
  { id: 'PAY-0104', date: '2024-10-15', description: 'Auto Insurance', method: 'Visa ending 4242', amount: 124, status: 'Paid' },
  { id: 'PAY-0103', date: '2024-10-15', description: 'Home Insurance', method: 'Visa ending 4242', amount: 89, status: 'Paid' },
  { id: 'PAY-0102', date: '2024-09-10', description: 'Renters Insurance', method: 'Visa ending 4242', amount: 15, status: 'Refunded' },
  { id: 'PAY-0101', date: '2024-09-01', description: 'Umbrella Insurance', method: 'Visa ending 4242', amount: 35, status: 'Paid' },
];
