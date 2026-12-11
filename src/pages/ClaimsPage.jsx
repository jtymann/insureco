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
import { Close, Report } from '@carbon/icons-react';
import { claims, claimStatuses } from '../data/claimsData';
import './ClaimsPage.scss';

const STATUS_TAG = { Submitted: 'blue', 'In Review': 'purple', Approved: 'green', Paid: 'teal', Denied: 'red' };
const FILTERS = ['All', ...claimStatuses];

const formatCurrency = (n) => `$${n.toLocaleString()}`;
const formatDate = (iso) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });

export default function ClaimsPage() {
  const [filter, setFilter] = useState('All');
  const [selectedId, setSelectedId] = useState(null);

  const filtered = useMemo(
    () => (filter === 'All' ? claims : claims.filter((c) => c.status === filter)),
    [filter]
  );
  const selected = claims.find((c) => c.id === selectedId) || null;

  const openCount = claims.filter((c) => c.status === 'Submitted' || c.status === 'In Review').length;
  const approvedCount = claims.filter((c) => c.status === 'Approved' || c.status === 'Paid').length;
  const totalPaid = claims.filter((c) => c.status === 'Paid').reduce((sum, c) => sum + c.amount, 0);

  const summary = [
    { label: 'Total Claims', value: claims.length, detail: 'All time' },
    { label: 'Open Claims', value: openCount, detail: 'Submitted or in review' },
    { label: 'Approved', value: approvedCount, detail: 'Approved or paid' },
    { label: 'Total Paid', value: formatCurrency(totalPaid), detail: 'Paid out to date' },
  ];

  return (
    <Grid fullWidth className="claims-page">
      <Column lg={16} md={8} sm={4} className="page-header">
        <div className="header-text">
          <Report size={32} className="page-icon" />
          <div>
            <Heading className="page-title">Claims Tracker</Heading>
            <p className="page-subtitle">Follow the progress of every claim you have filed</p>
          </div>
        </div>
      </Column>

      {summary.map((s) => (
        <Column key={s.label} lg={4} md={2} sm={2}>
          <Tile className="summary-stat">
            <p className="summary-label">{s.label}</p>
            <h3 className="summary-value">{s.value}</h3>
            <p className="summary-detail">{s.detail}</p>
          </Tile>
        </Column>
      ))}

      <Column lg={selected ? 10 : 16} md={8} sm={4}>
        <Tile className="data-tile">
          <div className="tile-header">
            <Heading className="tile-title">Claims ({filtered.length})</Heading>
          </div>
          <div className="switcher-wrap">
            <ContentSwitcher
              size="md"
              selectedIndex={FILTERS.indexOf(filter)}
              onChange={({ name }) => setFilter(name)}
            >
              {FILTERS.map((f) => (
                <Switch key={f} name={f} text={f} />
              ))}
            </ContentSwitcher>
          </div>
          {filtered.length > 0 ? (
            <div className="table-scroll">
              <Table size="lg">
                <TableHead>
                  <TableRow>
                    <TableHeader>Claim #</TableHeader>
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
                      className="claim-row"
                      isSelected={c.id === selectedId}
                      tabIndex={0}
                      onClick={() => setSelectedId(c.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedId(c.id);
                        }
                      }}
                    >
                      <TableCell>{c.id}</TableCell>
                      <TableCell>{c.type}</TableCell>
                      <TableCell>{formatDate(c.filedDate)}</TableCell>
                      <TableCell>{formatCurrency(c.amount)}</TableCell>
                      <TableCell><Tag type={STATUS_TAG[c.status]}>{c.status}</Tag></TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          ) : (
            <div className="empty-state">
              <Report size={48} />
              <h4>No claims found</h4>
              <p>There are no claims with this status</p>
              <Button kind="tertiary" onClick={() => setFilter('All')}>Show all claims</Button>
            </div>
          )}
        </Tile>
      </Column>

      {selected && (
        <Column lg={6} md={8} sm={4}>
          <Tile className="detail-panel">
            <div className="detail-header">
              <div>
                <Heading className="tile-title">{selected.id}</Heading>
                <p className="detail-sub">{selected.description}</p>
              </div>
              <Button
                kind="ghost"
                size="sm"
                hasIconOnly
                renderIcon={Close}
                iconDescription="Close details"
                onClick={() => setSelectedId(null)}
              />
            </div>
            <dl className="detail-meta">
              <div><dt>Policy</dt><dd>{selected.policyId}</dd></div>
              <div><dt>Amount</dt><dd>{formatCurrency(selected.amount)}</dd></div>
              <div><dt>Status</dt><dd><Tag type={STATUS_TAG[selected.status]}>{selected.status}</Tag></dd></div>
            </dl>
            <h4 className="timeline-title">Status timeline</h4>
            <ol className="claim-timeline">
              {selected.timeline.map((step, i) => (
                <li
                  key={`${step.status}-${step.date}`}
                  className={`claim-timeline__step${i === selected.timeline.length - 1 ? ' claim-timeline__step--current' : ''}`}
                >
                  <span className="claim-timeline__dot" aria-hidden="true" />
                  <div className="claim-timeline__content">
                    <span className="claim-timeline__status">{step.status}</span>
                    <span className="claim-timeline__date">{formatDate(step.date)}</span>
                    <span className="claim-timeline__note">{step.note}</span>
                  </div>
                </li>
              ))}
            </ol>
          </Tile>
        </Column>
      )}
    </Grid>
  );
}
