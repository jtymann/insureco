import React, { useState, useMemo } from 'react';
import {
  Grid,
  Column,
  Tile,
  Heading,
  Tag,
  ContentSwitcher,
  Switch,
  DataTable,
  Table,
  TableHead,
  TableRow,
  TableHeader,
  TableBody,
  TableCell,
} from '@carbon/react';
import claimsData from '../data/claimsData';
import './ClaimsPage.scss';

const FILTERS = ['All', 'Open', 'In Review', 'Approved', 'Denied'];
const TAG_TYPES = {
  Open: 'blue',
  'In Review': 'purple',
  Approved: 'green',
  Denied: 'red',
};

const currency = (n) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n);

const headers = [
  { key: 'id', header: 'Claim #' },
  { key: 'type', header: 'Type' },
  { key: 'dateFiled', header: 'Date filed' },
  { key: 'amount', header: 'Amount' },
  { key: 'status', header: 'Status' },
];

export default function ClaimsPage() {
  const [filterIndex, setFilterIndex] = useState(0);
  const [selectedId, setSelectedId] = useState(null);

  const filter = FILTERS[filterIndex];
  const rows = useMemo(
    () => claimsData.filter((c) => filter === 'All' || c.status === filter),
    [filter]
  );
  const selected = claimsData.find((c) => c.id === selectedId);

  const count = (s) => claimsData.filter((c) => c.status === s).length;
  const totalPaid = claimsData.filter((c) => c.status === 'Approved').reduce((s, c) => s + c.amount, 0);

  const tiles = [
    { label: 'Open', value: count('Open') },
    { label: 'In review', value: count('In Review') },
    { label: 'Approved', value: count('Approved') },
    { label: 'Total paid', value: currency(totalPaid) },
  ];

  return (
    <Grid fullWidth className="claims-page">
      <Column lg={16} md={8} sm={4} className="page-header">
        <Heading className="page-title">My Claims</Heading>
        <p className="page-subtitle">Track the status of your insurance claims</p>
      </Column>

      {tiles.map((t) => (
        <Column key={t.label} lg={4} md={2} sm={2}>
          <Tile className="summary-stat">
            <p className="summary-label">{t.label}</p>
            <h3 className="summary-value">{t.value}</h3>
          </Tile>
        </Column>
      ))}

      <Column lg={16} md={8} sm={4} className="filter-bar">
        <ContentSwitcher
          size="md"
          selectedIndex={filterIndex}
          onChange={({ index }) => setFilterIndex(index)}
        >
          {FILTERS.map((f) => (
            <Switch key={f} name={f} text={f} />
          ))}
        </ContentSwitcher>
      </Column>

      <Column lg={selected ? 10 : 16} md={8} sm={4} className="table-col">
        <DataTable rows={rows} headers={headers}>
          {({ rows: tableRows, headers: tableHeaders, getTableProps, getHeaderProps, getRowProps }) => (
            <Table {...getTableProps()}>
              <TableHead>
                <TableRow>
                  {tableHeaders.map((h) => {
                    const { key, ...rest } = getHeaderProps({ header: h });
                    return (
                      <TableHeader key={key} {...rest}>
                        {h.header}
                      </TableHeader>
                    );
                  })}
                </TableRow>
              </TableHead>
              <TableBody>
                {tableRows.map((row) => {
                  const claim = claimsData.find((c) => c.id === row.id);
                  const { key, ...rowProps } = getRowProps({ row });
                  return (
                    <TableRow
                      key={key}
                      {...rowProps}
                      className={`claim-row${row.id === selectedId ? ' claim-row--selected' : ''}`}
                      onClick={() => setSelectedId(row.id)}
                    >
                      <TableCell>{claim.id}</TableCell>
                      <TableCell>{claim.type}</TableCell>
                      <TableCell>{claim.dateFiled}</TableCell>
                      <TableCell>{currency(claim.amount)}</TableCell>
                      <TableCell>
                        <Tag type={TAG_TYPES[claim.status]} size="sm">
                          {claim.status}
                        </Tag>
                      </TableCell>
                    </TableRow>
                  );
                })}
                {tableRows.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={headers.length}>No claims match this filter.</TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          )}
        </DataTable>
      </Column>

      {selected && (
        <Column lg={6} md={8} sm={4}>
          <Tile className="detail-panel">
            <h4 className="detail-title">{selected.id}</h4>
            <p className="detail-meta">
              {selected.type} &middot; {currency(selected.amount)}
            </p>
            <p className="detail-desc">{selected.description}</p>
            <ol className="timeline">
              {selected.timeline.map((step) => (
                <li key={step.label} className={`timeline-item${step.done ? ' timeline-item--done' : ''}`}>
                  <span className="timeline-label">{step.label}</span>
                  <span className="timeline-date">{step.date}</span>
                </li>
              ))}
            </ol>
          </Tile>
        </Column>
      )}
    </Grid>
  );
}
