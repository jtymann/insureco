import PolicyCard from './PolicyCard';
import CoverageComparisonTable from './CoverageComparisonTable';
import QuoteCalculator from './QuoteCalculator';
import ClaimsProcessTimeline, { TIMELINE_ICONS } from './ClaimsProcessTimeline';
import AgentContactCard from './AgentContactCard';
import FaqAccordion from './FaqAccordion';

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
  CoverageComparisonTable: svg(`
    <rect x="2" y="3" width="44" height="30" rx="2" fill="none" stroke="#8d8d8d" stroke-width="1"/>
    <line x1="2" y1="11" x2="46" y2="11" stroke="#8d8d8d" stroke-width="0.9"/>
    <line x1="18" y1="3" x2="18" y2="33" stroke="#8d8d8d" stroke-width="0.75"/>
    <line x1="32" y1="3" x2="32" y2="33" stroke="#8d8d8d" stroke-width="0.75"/>
    <polyline points="23,19 25,21 28,17" fill="none" stroke="#da1e28" stroke-width="1.25"/>
    <line x1="37" y1="17" x2="41" y2="21" stroke="#525252" stroke-width="1"/>
    <line x1="41" y1="17" x2="37" y2="21" stroke="#525252" stroke-width="1"/>
    <polyline points="23,27 25,29 28,25" fill="none" stroke="#da1e28" stroke-width="1.25"/>`),
  QuoteCalculator: svg(`
    <rect x="4" y="1" width="40" height="34" rx="2" fill="none" stroke="#8d8d8d" stroke-width="1"/>
    <rect x="8" y="5" width="14" height="5" rx="1" fill="none" stroke="#525252" stroke-width="1"/>
    <rect x="26" y="5" width="14" height="5" rx="1" fill="none" stroke="#525252" stroke-width="1"/>
    <rect x="8" y="13" width="14" height="5" rx="1" fill="none" stroke="#525252" stroke-width="1"/>
    <rect x="26" y="13" width="14" height="5" rx="1" fill="none" stroke="#525252" stroke-width="1"/>
    <rect x="8" y="21" width="12" height="4" rx="1.5" fill="none" stroke="#da1e28" stroke-width="1.1"/>
    <rect x="8" y="28" width="20" height="3.5" rx="1" fill="none" stroke="#161616" stroke-width="1.25"/>`),
  ClaimsProcessTimeline: svg(`
    <line x1="9" y1="12" x2="39" y2="12" stroke="#8d8d8d" stroke-width="1"/>
    <circle cx="9" cy="12" r="4" fill="none" stroke="#da1e28" stroke-width="1.25"/>
    <circle cx="24" cy="12" r="4" fill="none" stroke="#da1e28" stroke-width="1.25"/>
    <circle cx="39" cy="12" r="4" fill="none" stroke="#da1e28" stroke-width="1.25"/>
    <rect x="4" y="21" width="10" height="2" rx="0.75" fill="none" stroke="#161616" stroke-width="0.9"/>
    <rect x="19" y="21" width="10" height="2" rx="0.75" fill="none" stroke="#161616" stroke-width="0.9"/>
    <rect x="34" y="21" width="10" height="2" rx="0.75" fill="none" stroke="#161616" stroke-width="0.9"/>
    <rect x="4" y="26" width="8" height="1.5" rx="0.75" fill="none" stroke="#8d8d8d" stroke-width="0.9"/>
    <rect x="19" y="26" width="8" height="1.5" rx="0.75" fill="none" stroke="#8d8d8d" stroke-width="0.9"/>
    <rect x="34" y="26" width="8" height="1.5" rx="0.75" fill="none" stroke="#8d8d8d" stroke-width="0.9"/>`),
  AgentContactCard: svg(`
    <rect x="2" y="6" width="44" height="24" rx="2" fill="none" stroke="#8d8d8d" stroke-width="1"/>
    <circle cx="13" cy="15" r="5" fill="none" stroke="#da1e28" stroke-width="1.25"/>
    <path d="M7 26 Q13 19 19 26" fill="none" stroke="#da1e28" stroke-width="1"/>
    <rect x="24" y="10" width="16" height="3" rx="1" fill="none" stroke="#161616" stroke-width="1"/>
    <rect x="24" y="16" width="12" height="2" rx="0.75" fill="none" stroke="#8d8d8d" stroke-width="0.9"/>
    <rect x="24" y="20" width="14" height="2" rx="0.75" fill="none" stroke="#8d8d8d" stroke-width="0.9"/>
    <rect x="24" y="24" width="10" height="3" rx="1.5" fill="none" stroke="#da1e28" stroke-width="1"/>`),
  FaqAccordion: svg(`
    <rect x="4" y="3" width="40" height="7" rx="1" fill="none" stroke="#8d8d8d" stroke-width="1"/>
    <polyline points="37,5.5 39,7.5 41,5.5" fill="none" stroke="#da1e28" stroke-width="1.1"/>
    <rect x="4" y="12" width="40" height="14" rx="1" fill="none" stroke="#8d8d8d" stroke-width="1"/>
    <rect x="8" y="15" width="16" height="2" rx="0.75" fill="none" stroke="#161616" stroke-width="1"/>
    <rect x="8" y="20" width="28" height="1.5" rx="0.75" fill="none" stroke="#8d8d8d" stroke-width="0.9"/>
    <rect x="4" y="28" width="40" height="6" rx="1" fill="none" stroke="#8d8d8d" stroke-width="1"/>`),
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
  {
    component: CoverageComparisonTable,
    name: 'CoverageComparisonTable',
    image: icons.CoverageComparisonTable,
    inputs: [
      { name: 'heading', type: 'string', defaultValue: 'Compare Coverage' },
      { name: 'featureColumnLabel', type: 'string', defaultValue: 'Coverage' },
      {
        name: 'plans',
        type: 'list',
        subFields: [
          { name: 'name', type: 'string', defaultValue: 'Plan' },
          { name: 'highlighted', type: 'boolean', defaultValue: false },
        ],
        defaultValue: [
          { name: 'Basic', highlighted: false },
          { name: 'Standard', highlighted: true },
          { name: 'Premium', highlighted: false },
        ],
      },
      {
        name: 'rows',
        type: 'list',
        subFields: [
          { name: 'label', type: 'string', defaultValue: 'Coverage item' },
          {
            name: 'values',
            type: 'string',
            defaultValue: 'yes, yes, yes',
            helperText:
              'Comma-separated, one value per plan in order. Use "yes" for a check, "no" for a cross, or any text (e.g. $500).',
          },
        ],
        defaultValue: [
          { label: 'Liability coverage', values: 'yes, yes, yes' },
          { label: 'Collision coverage', values: 'no, yes, yes' },
          { label: 'Roadside assistance', values: 'no, yes, yes' },
          { label: 'Deductible', values: '$1,000, $500, $250' },
          { label: 'Rental car reimbursement', values: 'no, no, yes' },
        ],
      },
    ],
  },
  {
    component: QuoteCalculator,
    name: 'QuoteCalculator',
    image: icons.QuoteCalculator,
    inputs: [
      { name: 'heading', type: 'string', defaultValue: 'Estimate Your Premium' },
      {
        name: 'description',
        type: 'string',
        defaultValue: 'Answer a few questions to see a ballpark monthly price.',
      },
      {
        name: 'coverageTypes',
        type: 'list',
        subFields: [
          { name: 'label', type: 'string', defaultValue: 'Coverage type' },
          { name: 'baseRate', type: 'string', defaultValue: '40', helperText: 'Placeholder monthly base rate in dollars' },
        ],
        defaultValue: [
          { label: 'Auto', baseRate: '45' },
          { label: 'Home', baseRate: '60' },
          { label: 'Renters', baseRate: '15' },
        ],
      },
      { name: 'defaultCoverageAmount', type: 'string', defaultValue: '100000' },
      { name: 'ctaText', type: 'string', defaultValue: 'Calculate Estimate' },
      {
        name: 'disclaimer',
        type: 'string',
        defaultValue:
          'Placeholder estimate for demonstration only. This is not a real quote and does not reflect actual rates.',
      },
    ],
  },
  {
    component: ClaimsProcessTimeline,
    name: 'ClaimsProcessTimeline',
    image: icons.ClaimsProcessTimeline,
    inputs: [
      { name: 'heading', type: 'string', defaultValue: 'How Claims Work' },
      { name: 'showIcons', type: 'boolean', defaultValue: true },
      {
        name: 'steps',
        type: 'list',
        subFields: [
          { name: 'title', type: 'string', defaultValue: 'Step title' },
          { name: 'description', type: 'longText', defaultValue: 'Describe this step.' },
          { name: 'icon', type: 'string', defaultValue: 'Document', enum: Object.keys(TIMELINE_ICONS) },
        ],
        defaultValue: [
          { title: 'Report your claim', description: 'Call us or file online as soon as it is safe to do so.', icon: 'Phone' },
          { title: 'Submit documentation', description: 'Upload photos, receipts, and any police or incident reports.', icon: 'DocumentAdd' },
          { title: 'Claim review', description: 'An adjuster reviews your claim and may contact you for details.', icon: 'Search' },
          { title: 'Get paid', description: 'Once approved, you receive your payment directly.', icon: 'Money' },
        ],
      },
    ],
  },
  {
    component: AgentContactCard,
    name: 'AgentContactCard',
    image: icons.AgentContactCard,
    inputs: [
      { name: 'photo', type: 'file', allowedFileTypes: ['jpeg', 'jpg', 'png', 'webp'] },
      { name: 'photoAlt', type: 'string', defaultValue: '', helperText: 'Defaults to the agent name' },
      { name: 'name', type: 'string', defaultValue: 'Jordan Rivera' },
      { name: 'title', type: 'string', defaultValue: 'Licensed Insurance Agent' },
      { name: 'phone', type: 'string', defaultValue: '(555) 123-4567' },
      { name: 'email', type: 'string', defaultValue: 'jordan.rivera@insureco.example' },
      { name: 'ctaText', type: 'string', defaultValue: 'Schedule a Call' },
      { name: 'ctaUrl', type: 'string', defaultValue: '/signup' },
    ],
  },
  {
    component: FaqAccordion,
    name: 'FaqAccordion',
    image: icons.FaqAccordion,
    inputs: [
      { name: 'heading', type: 'string', defaultValue: 'Frequently Asked Questions' },
      { name: 'singleOpen', type: 'boolean', defaultValue: false, friendlyName: 'One open at a time' },
      {
        name: 'items',
        type: 'list',
        subFields: [
          { name: 'question', type: 'string', defaultValue: 'Question?' },
          { name: 'answer', type: 'longText', defaultValue: 'Answer.' },
        ],
        defaultValue: [
          { question: 'How do I file a claim?', answer: 'You can file a claim online or by phone at any time. Have your policy number and incident details ready.' },
          { question: 'When will my coverage start?', answer: 'Coverage typically begins at 12:01 AM on the effective date shown on your policy.' },
          { question: 'Can I change my plan later?', answer: 'Yes. You can update your coverage level at any time from your dashboard or by contacting an agent.' },
        ],
      },
    ],
  },
];

export default insuranceBuilderComponents;
