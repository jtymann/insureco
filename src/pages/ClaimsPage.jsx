import React, { useState, useMemo } from 'react';
import {
  Grid,
  Column,
  Tile,
  Button,
  Heading,
  Tag,
  ContentSwitcher,
  Switch,
  Table,
  TableHead,
  TableRow,
  TableHeader,
  TableBody,
  TableCell,
} from '@carbon/react';
import { Report, Close } from '@carbon/icons-react';
import { claims, claimStatuses } from '../data/claimsData';
import { formatCurrency, formatDate } from '../utils/businessHelpers';
import './ClaimsPage.scss';

export const CLAIM_TAG_TYPE = { Open: 'blue', 'In Review': 'purple', Approved: 'green', Closed: 'gray' };

const filters = ['All', ...claimStatuses];

export default function ClaimsPage() {
  const [filterIndex, setFilterIndex] = useState(0);
  const [selectedId, setSelectedId] = useState(null);

  const filtered = useMemo(() => {
    const status = filters[filterIndex];
    return status === 'All' ? claims : claims.filter((c) => c.status === status);
  }, [filterIndex]);

  const selected = claims.find((c) => c.id === selectedId);
  const openCount = claims.filter((c) => c.status === 'Open' || c.status === 'In Review').length;
  const approvedTotal = claims
    .filter((c) => c.status === 'Approved' || c.status === 'Closed')
    .reduce((sum, c) => sum + c.amount, 0);

  const select = (id) => setSelectedId((cur) => (cur === id ? null : id));

  return (
    <Grid fullWidth className="claims-page">
      <Column lg={16} md={8} sm={4} className="page-header">
        <div className="header-text">
          <Report size={32} className="page-icon" />
          <div>
            <Heading className="page-title">Claims</Heading>
            <p className="page-subtitle">Track the status of your claims from filing to settlement</p>
          </div>
        </div>
      </Column>

      <Column lg={4} md={2} sm={2}>
        <Tile className="summary-stat">
          <p className="summary-label">Total Claims</p>
          <h3 className="summary-value">{claims.length}</h3>
          <p className="summary-detail">All time</p>
        </Tile>
      </Column>
      <Column lg={4} md={2} sm={2}>
        <Tile className="summary-stat">
          <p className="summary-label">In Progress</p>
          <h3 className="summary-value">{openCount}</h3>
          <p className="summary-detail">Open or in review</p>
        </Tile>
      </Column>
      <Column lg={4} md={2} sm={2}>
        <Tile className="summary-stat">
          <p className="summary-label">Approved</p>
          <h3 className="summary-value">{claims.filter((c) => c.status === 'Approved').length}</h3>
          <p className="summary-detail">Awaiting settlement</p>
        </Tile>
      </Column>
      <Column lg={4} md={2} sm={2}>
        <Tile className="summary-stat">
          <p className="summary-label">Paid / Approved Value</p>
          <h3 className="summary-value">{formatCurrency(approvedTotal, false)}</h3>
          <p className="summary-detail">Approved and closed claims</p>
        </Tile>
      </Column>

      <Column lg={16} md={8} sm={4}>
        <Tile className="data-tile">
          <div className="tile-header">
            <Heading className="tile-title">All Claims ({filtered.length})</Heading>
          </div>
          <div className="switcher-wrap">
            <ContentSwitcher
              size="md"
              selectedIndex={filterIndex}
              onChange={({ index }) => setFilterIndex(index)}
            >
              {filters.map((f) => (
                <Switch key={f} name={f} text={f} />
              ))}
            </ContentSwitcher>
          </div>
          {filtered.length > 0 ? (
            <Table size="lg" aria-label="Claims">
              <TableHead>
                <TableRow>
                  <TableHeader>Claim #</TableHeader>
                  <TableHeader>Policy</TableHeader>
                  <TableHeader>Type</TableHeader>
                  <TableHeader>Filed</TableHeader>
                  <TableHeader>Amount</TableHeader>
                  <TableHeader>Status</TableHeader>
                </TableRow>
              </TableHead>
              <TableBody>
                {filtered.map((c) => (
                  <TableRow
                    key={c.id}
                    className="claims-row"
                    isSelected={c.id === selectedId}
                    onClick={() => select(c.id)}
                  >
                    <TableCell>{c.id}</TableCell>
                    <TableCell>{c.policyName}</TableCell>
                    <TableCell>{c.type}</TableCell>
                    <TableCell>{formatDate(c.filedDate)}</TableCell>
                    <TableCell>{formatCurrency(c.amount, false)}</TableCell>
                    <TableCell>
                      <Tag type={CLAIM_TAG_TYPE[c.status]} size="sm">{c.status}</Tag>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <div className="empty-state">
              <Report size={48} />
              <h4>No claims found</h4>
              <p>There are no claims with this status</p>
              <Button kind="tertiary" onClick={() => setFilterIndex(0)}>Show all claims</Button>
            </div>
          )}
        </Tile>
      </Column>

      {selected && (
        <Column lg={16} md={8} sm={4}>
          <Tile className="detail-tile" aria-live="polite">
            <div className="tile-header">
              <Heading className="tile-title">
                {selected.id} <Tag type={CLAIM_TAG_TYPE[selected.status]} size="sm">{selected.status}</Tag>
              </Heading>
              <Button kind="ghost" size="sm" renderIcon={Close} onClick={() => setSelectedId(null)}>
                Close
              </Button>
            </div>
            <dl className="detail-meta">
              <div><dt>Policy</dt><dd>{selected.policyName}</dd></div>
              <div><dt>Filed</dt><dd>{formatDate(selected.filedDate)}</dd></div>
              <div><dt>Claim amount</dt><dd>{formatCurrency(selected.amount, false)}</dd></div>
            </dl>
            <p className="detail-description">{selected.description}</p>
            <ol className="claim-timeline" aria-label="Claim status timeline">
              {selected.timeline.map((step) => (
                <li key={step.label} className={`timeline-step--${step.state}`} aria-current={step.state === 'current' ? 'step' : undefined}>
                  <span className="timeline-label">{step.label}</span>
                  <span className="timeline-date">{step.date ? formatDate(step.date) : 'Pending'}</span>
                </li>
              ))}
            </ol>
          </Tile>
        </Column>
      )}
    </Grid>
  );
}
