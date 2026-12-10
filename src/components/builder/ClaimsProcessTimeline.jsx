import {
  Phone,
  Document,
  DocumentAdd,
  Search,
  Camera,
  Chat,
  Time,
  Money,
  CheckmarkOutline,
  UserAvatar,
} from '@carbon/icons-react';
import './ClaimsProcessTimeline.scss';

export const TIMELINE_ICONS = {
  Phone,
  Document,
  DocumentAdd,
  Search,
  Camera,
  Chat,
  Time,
  Money,
  CheckmarkOutline,
  UserAvatar,
};

const DEFAULT_STEPS = [
  {
    title: 'Report your claim',
    description: 'Call us or file online as soon as it is safe to do so.',
    icon: 'Phone',
  },
  {
    title: 'Submit documentation',
    description: 'Upload photos, receipts, and any police or incident reports.',
    icon: 'DocumentAdd',
  },
  {
    title: 'Claim review',
    description: 'An adjuster reviews your claim and may contact you for details.',
    icon: 'Search',
  },
  {
    title: 'Get paid',
    description: 'Once approved, you receive your payment directly.',
    icon: 'Money',
  },
];

export default function ClaimsProcessTimeline({
  heading = 'How Claims Work',
  steps = DEFAULT_STEPS,
  showIcons = true,
}) {
  const stepList = Array.isArray(steps) ? steps : [];

  return (
    <section className="builder-claims-timeline">
      {heading && <h2 className="builder-claims-timeline__heading">{heading}</h2>}
      <ol className="builder-claims-timeline__list">
        {stepList.map((step, index) => {
          const Icon = TIMELINE_ICONS[step?.icon];
          return (
            <li key={index} className="builder-claims-timeline__step">
              <span className="builder-claims-timeline__number" aria-hidden="true">
                {index + 1}
              </span>
              <div className="builder-claims-timeline__body">
                <h3 className="builder-claims-timeline__title">
                  {showIcons && Icon && (
                    <Icon
                      className="builder-claims-timeline__icon"
                      size={24}
                      aria-hidden="true"
                    />
                  )}
                  <span>{step?.title}</span>
                </h3>
                {step?.description && (
                  <p className="builder-claims-timeline__description">{step.description}</p>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
