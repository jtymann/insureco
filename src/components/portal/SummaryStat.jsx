import { Column, Tile } from '@carbon/react';

export default function SummaryStat({ label, value, detail, children, lg = 4, md = 2, sm = 2 }) {
  return (
    <Column lg={lg} md={md} sm={sm}>
      <Tile className="summary-stat">
        <p className="summary-label">{label}</p>
        {value != null && value !== '' ? <h3 className="summary-value">{value}</h3> : null}
        {children}
        {detail ? <p className="summary-detail">{detail}</p> : null}
      </Tile>
    </Column>
  );
}
