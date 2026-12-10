import { Button, Tile } from '@carbon/react';
import { Phone, Email, UserAvatar } from '@carbon/icons-react';
import useCtaLinkProps from './useCtaLinkProps';
import './AgentContactCard.scss';

export default function AgentContactCard({
  photo = '',
  photoAlt = '',
  name = 'Jordan Rivera',
  title = 'Licensed Insurance Agent',
  phone = '(555) 123-4567',
  email = 'jordan.rivera@insureco.example',
  ctaText = 'Schedule a Call',
  ctaUrl = '/signup',
}) {
  const ctaProps = useCtaLinkProps(ctaUrl);
  const phoneHref = phone ? `tel:${phone.replace(/[^\d+]/g, '')}` : '';

  return (
    <Tile className="builder-agent-card">
      <div className="builder-agent-card__photo">
        {photo ? (
          <img src={photo} alt={photoAlt || name} loading="lazy" />
        ) : (
          <UserAvatar size={64} aria-hidden="true" />
        )}
      </div>
      <div className="builder-agent-card__info">
        <h3 className="builder-agent-card__name">{name}</h3>
        {title && <p className="builder-agent-card__title">{title}</p>}
        <ul className="builder-agent-card__contacts">
          {phone && (
            <li>
              <Phone size={20} aria-hidden="true" />
              <a href={phoneHref}>{phone}</a>
            </li>
          )}
          {email && (
            <li>
              <Email size={20} aria-hidden="true" />
              <a href={`mailto:${email}`}>{email}</a>
            </li>
          )}
        </ul>
        {ctaText && (
          <Button className="builder-agent-card__cta" kind="primary" size="md" {...ctaProps}>
            {ctaText}
          </Button>
        )}
      </div>
    </Tile>
  );
}
