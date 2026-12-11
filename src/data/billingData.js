/**
 * Billing summary, upcoming charges, and payment history for /billing.
 * Amounts are numbers. Dates are YYYY-MM-DD.
 */
export const billingSummary = {
  nextPayment: { amount: 284.5, date: '2026-12-28', policy: 'Auto - POL-10482' },
  autopay: true,
  yearToDatePaid: 3126.75,
};

export const upcomingPayments = [
  { id: 'u1', date: '2026-12-28', policy: 'Auto - POL-10482', amount: 142.25 },
  { id: 'u2', date: '2026-12-30', policy: 'Home - POL-20931', amount: 98.75 },
  { id: 'u3', date: '2027-01-15', policy: 'Umbrella - POL-30177', amount: 43.5 },
];

export const pastPayments = [
  { id: 'p1', date: '2026-12-01', policy: 'Auto - POL-10482', method: 'Visa ending 4242', amount: 142.25, status: 'Paid' },
  { id: 'p2', date: '2026-11-30', policy: 'Home - POL-20931', method: 'Bank account ending 6611', amount: 98.75, status: 'Paid' },
  { id: 'p3', date: '2026-11-15', policy: 'Umbrella - POL-30177', method: 'Visa ending 4242', amount: 43.5, status: 'Paid' },
  { id: 'p4', date: '2026-11-01', policy: 'Auto - POL-10482', method: 'Visa ending 4242', amount: 142.25, status: 'Paid' },
  { id: 'p5', date: '2026-10-30', policy: 'Home - POL-20931', method: 'Bank account ending 6611', amount: 98.75, status: 'Failed' },
  { id: 'p6', date: '2026-10-15', policy: 'Umbrella - POL-30177', method: 'Visa ending 4242', amount: 43.5, status: 'Paid' },
  { id: 'p7', date: '2026-10-01', policy: 'Auto - POL-10482', method: 'Visa ending 4242', amount: 142.25, status: 'Paid' },
  { id: 'p8', date: '2026-09-30', policy: 'Home - POL-20931', method: 'Bank account ending 6611', amount: 98.75, status: 'Refunded' },
  { id: 'p9', date: '2026-09-15', policy: 'Umbrella - POL-30177', method: 'Mastercard ending 8890', amount: 43.5, status: 'Paid' },
  { id: 'p10', date: '2026-09-01', policy: 'Auto - POL-10482', method: 'Mastercard ending 8890', amount: 142.25, status: 'Paid' },
  { id: 'p11', date: '2025-12-01', policy: 'Auto - POL-10482', method: 'Visa ending 4242', amount: 135.0, status: 'Paid' },
  { id: 'p12', date: '2025-11-30', policy: 'Home - POL-20931', method: 'Bank account ending 6611', amount: 92.0, status: 'Pending' },
];

export const paymentFilters = [
  { id: 'all', text: 'All payments' },
  { id: 'year-2026', text: 'Year 2026' },
  { id: 'year-2025', text: 'Year 2025' },
  { id: 'Paid', text: 'Status: Paid' },
  { id: 'Pending', text: 'Status: Pending' },
  { id: 'Failed', text: 'Status: Failed' },
  { id: 'Refunded', text: 'Status: Refunded' },
];
