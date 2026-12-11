/**
 * Dashboard widgets: upcoming renewals and recent account activity.
 * `icon` is a key the dashboard maps to a Carbon icon.
 * `renewalDate` is a preformatted label, matching the widget copy.
 */
export const upcomingRenewals = [
  { id: 'POL-2024-001', name: 'Auto Insurance', renewalDate: '03/01/2026', daysRemaining: 12 },
  { id: 'POL-2024-002', name: 'Home Insurance', renewalDate: '04/15/2026', daysRemaining: 57 },
  { id: 'POL-2024-003', name: 'Umbrella Policy', renewalDate: '07/30/2026', daysRemaining: 163 },
];

export const recentActivity = [
  { id: 'payment', icon: 'payment', text: 'Premium payment of $124.00 received', time: '2 hours ago' },
  { id: 'claim', icon: 'claim', text: 'Claim CLM-2024-045 moved to In Review', time: '1 day ago' },
  { id: 'upload', icon: 'upload', text: 'Uploaded photos for claim CLM-2024-045', time: '2 days ago' },
  { id: 'address', icon: 'edit', text: 'Updated mailing address', time: '5 days ago' },
  { id: 'message', icon: 'message', text: 'Message from your agent about renewal', time: '1 week ago' },
];
