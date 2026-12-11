import React, { useState, useMemo } from 'react';
import {
  Grid,
  Column,
  Tile,
  Heading,
  Toggle,
  Dropdown,
  Tag,
  Button,
  Table,
  TableHead,
  TableRow,
  TableHeader,
  TableBody,
  TableCell,
  Pagination,
} from '@carbon/react';
import { Wallet } from '@carbon/icons-react';
import { billingSummary, upcomingPayments, paymentHistory, paymentStatuses } from '../data/billingData';
import './BillingPage.scss';

const STATUS_TAG = { Paid: 'green', Failed: 'red', Refunded: 'gray' };
const statusItems = ['All statuses', ...paymentStatuses];

const formatCurrency = (n) => `$${n.toLocaleString()}`;
const formatDate = (iso) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });

export default function BillingPage() {
  const [autopay, setAutopay] = useState(billingSummary.autopayEnabled);
  const [statusFilter, setStatusFilter] = useState(statusItems[0]);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);

  const filtered = useMemo(
    () => (statusFilter === statusItems[0] ? paymentHistory : paymentHistory.filter((p) => p.status === statusFilter)),
    [statusFilter]
  );
  const pageRows = filtered.slice((page - 1) * pageSize, page * pageSize);

  return (
    <Grid fullWidth className="billing-page">
      <Column lg={16} md={8} sm={4} className="page-header">
        <div className="header-text">
          <Wallet size={32} className="page-icon" />
          <div>
            <Heading className="page-title">Billing</Heading>
            <p className="page-subtitle">Manage payments, autopay, and view your payment history</p>
          </div>
        </div>
      </Column>

      <Column lg={5} md={4} sm={4}>
        <Tile className="summary-stat">
          <p className="summary-label">Next payment</p>
          <h3 className="summary-value">{formatCurrency(billingSummary.nextPayment.amount)}</h3>
          <p className="summary-detail">
            Due {formatDate(billingSummary.nextPayment.dueDate)} across {billingSummary.nextPayment.policyCount} policies
          </p>
        </Tile>
      </Column>

      <Column lg={6} md={4} sm={4}>
        <Tile className="summary-stat">
          <p className="summary-label">Autopay</p>
          <Toggle
            id="autopay-toggle"
            labelText="Autopay"
            hideLabel
            labelA="Off"
            labelB="On"
            toggled={autopay}
            onToggle={setAutopay}
          />
          <p className="summary-detail">
            {autopay ? 'Payments are taken automatically on the due date' : 'You will need to pay each bill manually'}
          </p>
        </Tile>
      </Column>

      <Column lg={5} md={8} sm={4}>
        <Tile className="summary-stat">
          <p className="summary-label">Year to date paid</p>
          <h3 className="summary-value">{formatCurrency(billingSummary.yearToDatePaid)}</h3>
          <p className="summary-detail">Across all policies in 2024</p>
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
                <div className="upcoming-info">
                  <span className="upcoming-name">{u.description}</span>
                  <span className="upcoming-meta">{u.policyId} &middot; Due {formatDate(u.dueDate)}</span>
                </div>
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
            <div className="tile-filter">
              <Dropdown
                id="payment-status-filter"
                titleText="Status"
                label="Select status"
                size="md"
                items={statusItems}
                selectedItem={statusFilter}
                onChange={({ selectedItem }) => { setStatusFilter(selectedItem); setPage(1); }}
              />
            </div>
          </div>
          {filtered.length > 0 ? (
            <>
              <div className="table-scroll">
                <Table size="lg">
                  <TableHead>
                    <TableRow>
                      <TableHeader>Date</TableHeader>
                      <TableHeader>Description</TableHeader>
                      <TableHeader>Method</TableHeader>
                      <TableHeader>Amount</TableHeader>
                      <TableHeader>Status</TableHeader>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {pageRows.map((p) => (
                      <TableRow key={p.id}>
                        <TableCell>{formatDate(p.date)}</TableCell>
                        <TableCell>{p.description}</TableCell>
                        <TableCell>{p.method}</TableCell>
                        <TableCell>{formatCurrency(p.amount)}</TableCell>
                        <TableCell><Tag type={STATUS_TAG[p.status]}>{p.status}</Tag></TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
              <Pagination
                page={page}
                pageSize={pageSize}
                pageSizes={[5, 10]}
                totalItems={filtered.length}
                onChange={({ page: pg, pageSize: size }) => { setPage(pg); setPageSize(size); }}
              />
            </>
          ) : (
            <div className="empty-state">
              <Wallet size={48} />
              <h4>No payments found</h4>
              <p>No payments match this status</p>
              <Button kind="tertiary" onClick={() => setStatusFilter(statusItems[0])}>Show all payments</Button>
            </div>
          )}
        </Tile>
      </Column>
    </Grid>
  );
}
