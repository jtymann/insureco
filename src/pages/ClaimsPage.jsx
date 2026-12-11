import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Grid,
  Column,
  Tile,
  Heading,
  Button,
  ContentSwitcher,
  Switch,
  Table,
  TableHead,
  TableRow,
  TableHeader,
  TableBody,
  TableCell,
} from '@carbon/react';
import { Task, Close } from '@carbon/icons-react';
import PortalPageHeader from '../components/portal/PortalPageHeader';
import SummaryStat from '../components/portal/SummaryStat';
import EmptyState from '../components/portal/EmptyState';
import StatusTag from '../components/portal/StatusTag';
import { claims } from '../data/claimsData';
import { formatCurrency } from '../utils/businessHelpers';
import { formatIsoDate } from '../utils/portalFormat';
import './ClaimsPage.scss';

const FILTERS = ['All', 'Open', 'In Review', 'Approved', 'Denied'];

export default function ClaimsPage() {
  const [filter, setFilter] = useState(FILTERS[0]);
  const [selectedId, setSelectedId] = useState(null);
  const panelRef = useRef(null);

  const rows = useMemo(
    () => claims.filter((claim) => filter === 'All' || claim.status === filter),
    [filter]
  );
  const selected = claims.find((claim) => claim.id === selectedId) || null;

  useEffect(() => {
    if (!selectedId) return undefined;
    panelRef.current?.focus();
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setSelectedId(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedId]);

  const count = (status) => claims.filter((claim) => claim.status === status).length;
  const totalPaid = claims
    .filter((claim) => claim.status === 'Approved')
    .reduce((sum, claim) => sum + claim.amount, 0);

  const openClaim = (id) => setSelectedId(id);

  return (
    <Grid fullWidth className="claims-page">
      <PortalPageHeader
        icon={Task}
        title="My Claims"
        subtitle="Track the status of your insurance claims"
      />

      <SummaryStat label="Open" value={count('Open')} />
      <SummaryStat label="In review" value={count('In Review')} />
      <SummaryStat label="Approved" value={count('Approved')} />
      <SummaryStat label="Total paid" value={formatCurrency(totalPaid, false)} />

      <Column lg={16} md={8} sm={4} className="filter-bar">
        <ContentSwitcher
          size="md"
          selectedIndex={FILTERS.indexOf(filter)}
          onChange={({ index }) => setFilter(FILTERS[index])}
        >
          {FILTERS.map((name) => (
            <Switch key={name} name={name} text={name} />
          ))}
        </ContentSwitcher>
      </Column>

      <Column lg={selected ? 10 : 16} md={8} sm={4}>
        <Tile className="data-tile">
          <div className="tile-header">
            <Heading className="tile-title">Claims ({rows.length})</Heading>
          </div>
          {rows.length > 0 ? (
            <Table size="lg">
              <TableHead>
                <TableRow>
                  <TableHeader>Claim #</TableHeader>
                  <TableHeader>Type</TableHeader>
                  <TableHeader>Date filed</TableHeader>
                  <TableHeader>Amount</TableHeader>
                  <TableHeader>Status</TableHeader>
                </TableRow>
              </TableHead>
              <TableBody>
                {rows.map((claim) => {
                  const isSelected = claim.id === selectedId;
                  return (
                    <TableRow
                      key={claim.id}
                      className={`claim-row${isSelected ? ' claim-row--selected' : ''}`}
                      isSelected={isSelected}
                      tabIndex={0}
                      aria-selected={isSelected}
                      onClick={() => openClaim(claim.id)}
                      onKeyDown={(event) => {
                        if (event.key === 'Enter' || event.key === ' ') {
                          event.preventDefault();
                          openClaim(claim.id);
                        }
                      }}
                    >
                      <TableCell>{claim.id}</TableCell>
                      <TableCell>{claim.type}</TableCell>
                      <TableCell>{formatIsoDate(claim.dateFiled)}</TableCell>
                      <TableCell>{formatCurrency(claim.amount, false)}</TableCell>
                      <TableCell>
                        <StatusTag status={claim.status} size="sm" />
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          ) : (
            <EmptyState icon={Task} title="No claims match this filter" message="Choose another status to see more claims." />
          )}
        </Tile>
      </Column>

      {selected && (
        <Column lg={6} md={8} sm={4}>
          <Tile className="detail-panel">
            <div ref={panelRef} tabIndex={-1} className="detail-panel-body" aria-label={`Details for claim ${selected.id}`}>
              <div className="detail-header">
                <h3 className="detail-title">{selected.id}</h3>
                <Button kind="ghost" size="sm" renderIcon={Close} onClick={() => setSelectedId(null)}>
                  Close
                </Button>
              </div>
              <div className="detail-meta">
                <StatusTag status={selected.status} size="sm" />
                <span>
                  {selected.type} &middot; {formatCurrency(selected.amount, false)}
                </span>
              </div>
              <p className="detail-desc">{selected.description}</p>
              <ol className="timeline" aria-label="Claim status timeline">
                {selected.timeline.map((step) => (
                  <li key={step.label} className={`timeline-item${step.done ? ' timeline-item--done' : ''}`}>
                    <span className="timeline-label">{step.label}</span>
                    <span className="timeline-date">{formatIsoDate(step.date)}</span>
                  </li>
                ))}
              </ol>
            </div>
          </Tile>
        </Column>
      )}
    </Grid>
  );
}
