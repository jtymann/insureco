import PolicyCard from './PolicyCard';

const svg = (body) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 36">${body}</svg>`,
  )}`;

const icons = {
  PolicyCard: svg(`
    <rect x="10" y="1" width="28" height="34" rx="2" fill="none" stroke="#da1e28" stroke-width="1.25"/>
    <rect x="15" y="5" width="14" height="2.5" rx="1" fill="none" stroke="#161616" stroke-width="1"/>
    <rect x="15" y="10" width="10" height="4" rx="1" fill="none" stroke="#161616" stroke-width="1.1"/>
    <rect x="15" y="17" width="18" height="1.5" rx="0.75" fill="none" stroke="#8d8d8d" stroke-width="0.9"/>
    <rect x="15" y="21" width="16" height="1.5" rx="0.75" fill="none" stroke="#8d8d8d" stroke-width="0.9"/>
    <rect x="15" y="28" width="18" height="4" rx="1.5" fill="none" stroke="#da1e28" stroke-width="1.1"/>`),
};

const insuranceBuilderComponents = [
  {
    component: PolicyCard,
    name: 'PolicyCard',
    image: icons.PolicyCard,
    inputs: [
      { name: 'planName', type: 'string', defaultValue: 'Standard Plan' },
      {
        name: 'pricePerMonth',
        type: 'string',
        defaultValue: '89',
        helperText: 'Number only; the $ sign is added automatically',
      },
      { name: 'priceSuffix', type: 'string', defaultValue: '/mo' },
      { name: 'description', type: 'string', defaultValue: '' },
      {
        name: 'features',
        type: 'list',
        subFields: [{ name: 'text', type: 'string', defaultValue: 'Feature' }],
        defaultValue: [
          { text: 'Collision and comprehensive coverage' },
          { text: '24/7 roadside assistance' },
          { text: 'Rental car reimbursement' },
        ],
      },
      { name: 'ctaText', type: 'string', defaultValue: 'Get a Quote' },
      { name: 'ctaUrl', type: 'string', defaultValue: '/signup' },
      { name: 'highlighted', type: 'boolean', defaultValue: false },
      {
        name: 'badgeText',
        type: 'string',
        defaultValue: 'Most Popular',
        helperText: 'Shown only when highlighted',
      },
    ],
  },
];

export default insuranceBuilderComponents;
