import React, { useState, useMemo } from 'react';
import {
  Grid,
  Column,
  Tile,
  Heading,
  Toggle,
  Dropdown,
  Tag,
  Table,
  TableHead,
  TableRow,
  TableHeader,
  TableBody,
  TableCell,
  Pagination,
} from '@carbon/react';
import { Receipt } from '@carbon/icons-react';
import { upcomingPayments, paymentHistory, paymentStatuses } from '../data/billingData';
import { formatCurrency, formatDate } from '../utils/businessHelpers';
import './BillingPage.scss';

const PAYMENT_TAG_TYPE = { Paid: 'green', Failed: 'red', Refunded: 'gray' };
const statusItems = [{ id: 'all', text: 'All Statuses' }, ...paymentStatuses.map((s) => ({ id: s, text: s }))];

export default function BillingPage() {
  const [autopay, setAutopay] = useState(true);
  const [statusFilter, setStatusFilter] = useState('all');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);

  const filtered = useMemo(
    () => paymentHistory.filter((p) => statusFilter === 'all' || p.status === statusFilter),
    [statusFilter]
  );
  const pageRows = filtered.slice((page - 1) * pageSize, page * pageSize);

  const nextPayment = upcomingPayments[0];
  const ytdPaid = paymentHistory.filter((p) => p.status === 'Paid').reduce((sum, p) => sum + p.amount, 0);

  return (
    <Grid fullWidth className="billing-page">
      <Column lg={16} md={8} sm={4} className="page-header">
        <div className="header-text">
          <Receipt size={32} className="page-icon" />
          <div>
            <Heading className="page-title">Billing</Heading>
            <p className="page-subtitle">Manage payments, autopay and billing history</p>
          </div>
        </div>
      </Column>

      <Column lg={5} md={8} sm={4}>
        <Tile className="summary-stat">
          <p className="summary-label">Next Payment</p>
          <h3 className="summary-value">{formatCurrency(nextPayment.amount)}</h3>
          <p className="summary-detail">Due {formatDate(nextPayment.dueDate)} - {nextPayment.policyName}</p>
        </Tile>
      </Column>
      <Column lg={5} md={4} sm={4}>
        <Tile className="summary-stat">
          <p className="summary-label">Autopay</p>
          <Toggle
            id="autopay-toggle"
            labelText="Automatic payments"
            labelA="Off"
            labelB="On"
            toggled={autopay}
            onToggle={setAutopay}
          />
          <p className="summary-detail">
            {autopay ? 'Payments are drafted on their due date' : 'You will need to pay manually'}
          </p>
        </Tile>
      </Column>
      <Column lg={6} md={4} sm={4}>
        <Tile className="summary-stat">
          <p className="summary-label">Year-to-Date Paid</p>
          <h3 className="summary-value">{formatCurrency(ytdPaid)}</h3>
          <p className="summary-detail">Successful payments this year</p>
        </Tile>
      </Column>

      <Column lg={16} md={8} sm={4}>
        <Tile className="data-tile">
          <div className="tile-header">
            <Heading className="tile-title">Upcoming Payments</Heading>
          </div>
          <ul className="upcoming-list">
            {upcomingPayments.map((p) => (
              <li key={p.id}>
                <div>
                  <p className="upcoming-name">{p.policyName}</p>
                  <p className="upcoming-due">Due {formatDate(p.dueDate)}</p>
                </div>
                <span className="upcoming-amount">{formatCurrency(p.amount)}</span>
              </li>
            ))}
          </ul>
        </Tile>
      </Column>

      <Column lg={16} md={8} sm={4}>
        <Tile className="data-tile">
          <div className="tile-header">
            <Heading className="tile-title">Payment History ({filtered.length})</Heading>
            <Dropdown
              id="payment-status-filter"
              className="history-filter"
              titleText="Status"
              label="Select status"
              size="sm"
              items={statusItems}
              itemToString={(i) => (i ? i.text : '')}
              selectedItem={statusItems.find((i) => i.id === statusFilter)}
              onChange={({ selectedItem }) => { setStatusFilter(selectedItem.id); setPage(1); }}
            />
          </div>
          <Table size="lg" aria-label="Payment history">
            <TableHead>
              <TableRow>
                <TableHeader>Date</TableHeader>
                <TableHeader>Policy</TableHeader>
                <TableHeader>Method</TableHeader>
                <TableHeader>Amount</TableHeader>
                <TableHeader>Status</TableHeader>
              </TableRow>
            </TableHead>
            <TableBody>
              {pageRows.map((p) => (
                <TableRow key={p.id}>
                  <TableCell>{formatDate(p.date)}</TableCell>
                  <TableCell>{p.policyName}</TableCell>
                  <TableCell>{p.method}</TableCell>
                  <TableCell>{formatCurrency(p.amount)}</TableCell>
                  <TableCell><Tag type={PAYMENT_TAG_TYPE[p.status]} size="sm">{p.status}</Tag></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <Pagination
            page={page}
            pageSize={pageSize}
            pageSizes={[5, 10]}
            totalItems={filtered.length}
            onChange={({ page: pg, pageSize: ps }) => { setPage(pg); setPageSize(ps); }}
          />
        </Tile>
      </Column>
    </Grid>
  );
}
