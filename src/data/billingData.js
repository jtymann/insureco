export const upcomingPayments = [
  { id: 'UP-1', policyName: '2021 Toyota Camry', policyId: 'POL-1001', amount: 123.33, dueDate: '2025-12-20' },
  { id: 'UP-2', policyName: '412 Maple Street', policyId: 'POL-1003', amount: 155.0, dueDate: '2026-01-05' },
  { id: 'UP-3', policyName: '2019 Ford F-150', policyId: 'POL-1002', amount: 160.0, dueDate: '2026-01-15' },
  { id: 'UP-4', policyName: 'Term Life 20-Year', policyId: 'POL-1005', amount: 80.0, dueDate: '2026-02-01' },
];

export const paymentStatuses = ['Paid', 'Failed', 'Refunded'];

export const paymentHistory = [
  { id: 'PAY-901', date: '2025-12-01', policyName: 'Term Life 20-Year', method: 'Visa ending 4242', amount: 80.0, status: 'Paid' },
  { id: 'PAY-900', date: '2025-11-20', policyName: '2021 Toyota Camry', method: 'Visa ending 4242', amount: 123.33, status: 'Paid' },
  { id: 'PAY-899', date: '2025-11-15', policyName: '2019 Ford F-150', method: 'Bank account ending 6611', amount: 160.0, status: 'Paid' },
  { id: 'PAY-898', date: '2025-11-05', policyName: '412 Maple Street', method: 'Visa ending 4242', amount: 155.0, status: 'Paid' },
  { id: 'PAY-897', date: '2025-11-01', policyName: 'Term Life 20-Year', method: 'Visa ending 4242', amount: 80.0, status: 'Paid' },
  { id: 'PAY-896', date: '2025-10-20', policyName: '2021 Toyota Camry', method: 'Visa ending 4242', amount: 123.33, status: 'Failed' },
  { id: 'PAY-895', date: '2025-10-15', policyName: '2019 Ford F-150', method: 'Bank account ending 6611', amount: 160.0, status: 'Paid' },
  { id: 'PAY-894', date: '2025-10-05', policyName: '412 Maple Street', method: 'Visa ending 4242', amount: 155.0, status: 'Paid' },
  { id: 'PAY-893', date: '2025-09-28', policyName: 'Downtown Apartment', method: 'Visa ending 4242', amount: 20.0, status: 'Refunded' },
  { id: 'PAY-892', date: '2025-09-20', policyName: '2021 Toyota Camry', method: 'Visa ending 4242', amount: 123.33, status: 'Paid' },
  { id: 'PAY-891', date: '2025-09-15', policyName: '2019 Ford F-150', method: 'Bank account ending 6611', amount: 160.0, status: 'Paid' },
  { id: 'PAY-890', date: '2025-09-05', policyName: '412 Maple Street', method: 'Visa ending 4242', amount: 155.0, status: 'Paid' },
];
