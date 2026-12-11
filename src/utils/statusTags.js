/**
 * Carbon Tag colors for personal-policy statuses.
 * Kept separate from businessHelpers.getStatusTagType, which maps a
 * different set of business-asset statuses.
 */
export const PORTAL_STATUS_TAG_TYPES = {
  Active: 'green',
  Pending: 'blue',
  Denied: 'red',
  Expired: 'gray',
  Open: 'blue',
  'In Review': 'purple',
  Approved: 'green',
  Paid: 'green',
  Failed: 'red',
  Refunded: 'gray',
};

export function getPortalStatusTagType(status) {
  return PORTAL_STATUS_TAG_TYPES[status] || 'gray';
}

/** Tag color for a renewal that is due in `daysRemaining` days. */
export function getRenewalUrgencyTagType(daysRemaining) {
  if (daysRemaining <= 30) return 'red';
  if (daysRemaining <= 90) return 'blue';
  return 'gray';
}
