import { Button, Tag, Tile } from '@carbon/react';
import { Checkmark } from '@carbon/icons-react';
import useCtaLinkProps from './useCtaLinkProps';
import './PolicyCard.scss';

const DEFAULT_FEATURES = [
  { text: 'Collision and comprehensive coverage' },
  { text: '24/7 roadside assistance' },
  { text: 'Rental car reimbursement' },
];

export default function PolicyCard({
  planName = 'Standard Plan',
  pricePerMonth = '89',
  priceSuffix = '/mo',
  description = '',
  features = DEFAULT_FEATURES,
  ctaText = 'Get a Quote',
  ctaUrl = '/signup',
  highlighted = false,
  badgeText = 'Most Popular',
}) {
  const ctaProps = useCtaLinkProps(ctaUrl);
  const featureList = Array.isArray(features) ? features : [];

  return (
    <Tile
      className={`builder-policy-card${highlighted ? ' builder-policy-card--highlighted' : ''}`}
    >
      {highlighted && badgeText && (
        <Tag type="red" className="builder-policy-card__badge">
          {badgeText}
        </Tag>
      )}
      <h3 className="builder-policy-card__name">{planName}</h3>
      {description && <p className="builder-policy-card__description">{description}</p>}
      <p className="builder-policy-card__price">
        <span className="builder-policy-card__amount">${pricePerMonth}</span>
        {priceSuffix && <span className="builder-policy-card__suffix">{priceSuffix}</span>}
      </p>
      <ul className="builder-policy-card__features">
        {featureList.map((feature, index) => (
          <li key={index} className="builder-policy-card__feature">
            <Checkmark size={20} aria-hidden="true" />
            <span>{feature?.text}</span>
          </li>
        ))}
      </ul>
      {ctaText && (
        <Button
          className="builder-policy-card__cta"
          kind={highlighted ? 'primary' : 'tertiary'}
          {...ctaProps}
        >
          {ctaText}
        </Button>
      )}
    </Tile>
  );
}
