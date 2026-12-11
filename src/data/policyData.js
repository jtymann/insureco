export const policyTypes = ['Auto', 'Home', 'Life', 'Renters', 'Umbrella'];
export const policyStatuses = ['Active', 'Pending', 'Expired'];

export const policies = [
  { id: 'POL-1001', name: '2021 Toyota Camry', type: 'Auto', status: 'Active', premium: 1480, coverage: 100000, startDate: '2025-03-01', endDate: '2026-03-01' },
  { id: 'POL-1002', name: '2019 Ford F-150', type: 'Auto', status: 'Active', premium: 1920, coverage: 150000, startDate: '2025-05-15', endDate: '2026-05-15' },
  { id: 'POL-1003', name: '412 Maple Street', type: 'Home', status: 'Active', premium: 1860, coverage: 425000, startDate: '2025-01-10', endDate: '2026-01-10' },
  { id: 'POL-1004', name: 'Lakehouse - 88 Shore Rd', type: 'Home', status: 'Pending', premium: 2350, coverage: 610000, startDate: '2026-01-05', endDate: '2027-01-05' },
  { id: 'POL-1005', name: 'Term Life 20-Year', type: 'Life', status: 'Active', premium: 960, coverage: 500000, startDate: '2024-09-01', endDate: '2044-09-01' },
  { id: 'POL-1006', name: 'Downtown Apartment', type: 'Renters', status: 'Active', premium: 240, coverage: 40000, startDate: '2025-07-01', endDate: '2026-07-01' },
  { id: 'POL-1007', name: 'Personal Umbrella', type: 'Umbrella', status: 'Active', premium: 380, coverage: 1000000, startDate: '2025-02-20', endDate: '2026-02-20' },
  { id: 'POL-1008', name: '2015 Honda Civic', type: 'Auto', status: 'Expired', premium: 1100, coverage: 60000, startDate: '2023-04-01', endDate: '2025-04-01' },
  { id: 'POL-1009', name: 'Previous Home - 7 Oak Ave', type: 'Home', status: 'Expired', premium: 1540, coverage: 300000, startDate: '2022-06-01', endDate: '2024-06-01' },
  { id: 'POL-1010', name: '2024 Subaru Outback', type: 'Auto', status: 'Pending', premium: 1620, coverage: 120000, startDate: '2026-01-15', endDate: '2027-01-15' },
  { id: 'POL-1011', name: 'Whole Life Starter', type: 'Life', status: 'Expired', premium: 700, coverage: 150000, startDate: '2020-02-01', endDate: '2025-02-01' },
];
