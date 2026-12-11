import React, { useState, useMemo } from 'react';
import {
  Grid,
  Column,
  Tile,
  Heading,
  Toggle,
  Dropdown,
  Tag,
  Pagination,
  DataTable,
  Table,
  TableHead,
  TableRow,
  TableHeader,
  TableBody,
  TableCell,
} from '@carbon/react';
import {
  billingSummary,
  upcomingPayments,
  pastPayments,
  filterOptions,
} from '../data/billingData';
import './BillingPage.scss';

const formatCurrency = (n) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(n);

const formatDate = (iso) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

const statusType = { Paid: 'green', Pending: 'blue', Failed: 'red', Refunded: 'gray' };

const headers = [
  { key: 'date', header: 'Date' },
  { key: 'policy', header: 'Policy' },
  { key: 'method', header: 'Method' },
  { key: 'amount', header: 'Amount' },
  { key: 'status', header: 'Status' },
];

export default function BillingPage() {
  const [autopay, setAutopay] = useState(billingSummary.autopay);
  const [filter, setFilter] = useState(filterOptions[0]);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);

  const filtered = useMemo(() => {
    if (filter.id === 'all') return pastPayments;
    if (filter.id.startsWith('year-')) {
      return pastPayments.filter((p) => p.date.startsWith(filter.id.slice(5)));
    }
    return pastPayments.filter((p) => p.status === filter.id);
  }, [filter]);

  const rows = useMemo(
    () =>
      filtered
        .slice((page - 1) * pageSize, page * pageSize)
        .map((p) => ({ ...p, date: formatDate(p.date), amount: formatCurrency(p.amount) })),
    [filtered, page, pageSize]
  );

  const statusById = useMemo(
    () => Object.fromEntries(pastPayments.map((p) => [p.id, p.status])),
    []
  );

  return (
    <Grid fullWidth className="billing-page">
      <Column lg={16} md={8} sm={4} className="page-header">
        <Heading className="page-title">Billing</Heading>
        <p className="page-subtitle">Manage upcoming payments and review your payment history</p>
      </Column>

      <Column lg={5} md={4} sm={4}>
        <Tile className="summary-stat">
          <p className="summary-label">Next payment due</p>
          <h3 className="summary-value">{formatCurrency(billingSummary.nextPayment.amount)}</h3>
          <p className="summary-detail">Due {formatDate(billingSummary.nextPayment.date)}</p>
        </Tile>
      </Column>

      <Column lg={5} md={4} sm={4}>
        <Tile className="summary-stat">
          <p className="summary-label">Autopay</p>
          <Toggle
            id="autopay-toggle"
            size="sm"
            labelText="Autopay"
            hideLabel
            labelA="Off"
            labelB="On"
            toggled={autopay}
            onToggle={setAutopay}
          />
          <p className="summary-detail">
            {autopay ? 'Payments are charged automatically' : 'You will pay manually'}
          </p>
        </Tile>
      </Column>

      <Column lg={6} md={8} sm={4}>
        <Tile className="summary-stat">
          <p className="summary-label">Paid year to date</p>
          <h3 className="summary-value">{formatCurrency(billingSummary.yearToDatePaid)}</h3>
          <p className="summary-detail">Across all policies</p>
        </Tile>
      </Column>

      <Column lg={16} md={8} sm={4}>
        <Tile className="data-tile">
          <div className="tile-header">
            <Heading className="tile-title">Upcoming payments</Heading>
          </div>
          <ul className="upcoming-list">
            {upcomingPayments.map((u) => (
              <li key={u.id} className="upcoming-item">
                <span className="upcoming-date">{formatDate(u.date)}</span>
                <span className="upcoming-policy">{u.policy}</span>
                <span className="upcoming-amount">{formatCurrency(u.amount)}</span>
              </li>
            ))}
          </ul>
        </Tile>
      </Column>

      <Column lg={16} md={8} sm={4}>
        <Tile className="data-tile">
          <div className="tile-header">
            <Heading className="tile-title">Payment history ({filtered.length})</Heading>
            <Dropdown
              id="billing-filter"
              className="billing-filter"
              titleText="Filter"
              hideLabel
              label="Filter payments"
              size="md"
              items={filterOptions}
              itemToString={(item) => (item ? item.text : '')}
              selectedItem={filter}
              onChange={({ selectedItem }) => {
                setFilter(selectedItem);
                setPage(1);
              }}
            />
          </div>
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
                    const { key, ...rest } = getRowProps({ row });
                    return (
                      <TableRow key={key} {...rest}>
                        {row.cells.map((cell) => (
                          <TableCell key={cell.id}>
                            {cell.info.header === 'status' ? (
                              <Tag type={statusType[statusById[row.id]]} size="sm">
                                {cell.value}
                              </Tag>
                            ) : (
                              cell.value
                            )}
                          </TableCell>
                        ))}
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            )}
          </DataTable>
          {filtered.length === 0 && <p className="empty-state">No payments match this filter.</p>}
          <Pagination
            page={page}
            pageSize={pageSize}
            pageSizes={[5, 10]}
            totalItems={filtered.length}
            onChange={({ page: p, pageSize: s }) => {
              setPage(p);
              setPageSize(s);
            }}
          />
        </Tile>
      </Column>
    </Grid>
  );
}
