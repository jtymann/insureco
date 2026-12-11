import { Column, Heading } from '@carbon/react';

export default function PortalPageHeader({ icon: Icon, title, subtitle, actions }) {
  return (
    <Column lg={16} md={8} sm={4} className="page-header">
      <div className="header-content">
        <div className="header-text">
          {Icon ? <Icon size={32} className="page-icon" aria-hidden="true" /> : null}
          <div>
            <Heading className="page-title">{title}</Heading>
            {subtitle ? <p className="page-subtitle">{subtitle}</p> : null}
          </div>
        </div>
        {actions || null}
      </div>
    </Column>
  );
}
