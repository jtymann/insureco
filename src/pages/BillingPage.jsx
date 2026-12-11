import { useMemo, useState } from 'react';
import {
  Grid,
  Column,
  Tile,
  Heading,
  Toggle,
  Dropdown,
  Table,
  TableHead,
  TableRow,
  TableHeader,
  TableBody,
  TableCell,
  Pagination,
} from '@carbon/react';
import { Wallet } from '@carbon/icons-react';
import PortalPageHeader from '../components/portal/PortalPageHeader';
import SummaryStat from '../components/portal/SummaryStat';
import EmptyState from '../components/portal/EmptyState';
import StatusTag from '../components/portal/StatusTag';
import { billingSummary, upcomingPayments, pastPayments, paymentFilters } from '../data/billingData';
import { formatCurrency } from '../utils/businessHelpers';
import { formatIsoDate } from '../utils/portalFormat';
import { usePagedTable } from '../hooks/usePagedTable';
import './BillingPage.scss';

function matchesPaymentFilter(payment, filterId) {
  if (filterId === 'all') return true;
  if (filterId.startsWith('year-')) return payment.date.startsWith(filterId.slice('year-'.length));
  return payment.status === filterId;
}

export default function BillingPage() {
  const [autopay, setAutopay] = useState(billingSummary.autopay);
  const [filterId, setFilterId] = useState(paymentFilters[0].id);

  const filtered = useMemo(
    () => pastPayments.filter((payment) => matchesPaymentFilter(payment, filterId)),
    [filterId]
  );
  const table = usePagedTable(filtered, 5);
  const selectedFilter = paymentFilters.find((item) => item.id === filterId) || paymentFilters[0];

  return (
    <Grid fullWidth className="billing-page">
      <PortalPageHeader
        icon={Wallet}
        title="Billing"
        subtitle="Manage upcoming payments and review your payment history"
      />

      <SummaryStat
        lg={5}
        md={4}
        sm={4}
        label="Next payment due"
        value={formatCurrency(billingSummary.nextPayment.amount)}
        detail={`Due ${formatIsoDate(billingSummary.nextPayment.date)} · ${billingSummary.nextPayment.policy}`}
      />
      <SummaryStat
        lg={5}
        md={4}
        sm={4}
        label="Autopay"
        detail={autopay ? 'Payments are charged automatically' : 'You will pay manually'}
      >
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
      </SummaryStat>
      <SummaryStat
        lg={6}
        md={8}
        sm={4}
        label="Paid year to date"
        value={formatCurrency(billingSummary.yearToDatePaid)}
        detail="Across all policies"
      />

      <Column lg={16} md={8} sm={4}>
        <Tile className="data-tile">
          <div className="tile-header">
            <Heading className="tile-title">Upcoming payments</Heading>
          </div>
          <ul className="upcoming-list">
            {upcomingPayments.map((payment) => (
              <li key={payment.id} className="upcoming-item">
                <span className="upcoming-date">{formatIsoDate(payment.date)}</span>
                <span className="upcoming-policy">{payment.policy}</span>
                <span className="upcoming-amount">{formatCurrency(payment.amount)}</span>
              </li>
            ))}
          </ul>
        </Tile>
      </Column>

      <Column lg={16} md={8} sm={4}>
        <Tile className="data-tile">
          <div className="tile-header">
            <Heading className="tile-title">Payment history ({table.total})</Heading>
            <Dropdown
              id="billing-filter"
              className="billing-filter"
              titleText="Filter payments"
              hideLabel
              label="Filter payments"
              size="md"
              items={paymentFilters}
              itemToString={(item) => (item ? item.text : '')}
              selectedItem={selectedFilter}
              onChange={({ selectedItem }) => {
                if (selectedItem) setFilterId(selectedItem.id);
              }}
            />
          </div>
          {table.total > 0 ? (
            <>
              <Table size="lg">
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
                  {table.rows.map((payment) => (
                    <TableRow key={payment.id}>
                      <TableCell>{formatIsoDate(payment.date)}</TableCell>
                      <TableCell>{payment.policy}</TableCell>
                      <TableCell>{payment.method}</TableCell>
                      <TableCell>{formatCurrency(payment.amount)}</TableCell>
                      <TableCell>
                        <StatusTag status={payment.status} size="sm" />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              <Pagination
                page={table.page}
                pageSize={table.pageSize}
                pageSizes={[5, 10]}
                totalItems={table.total}
                onChange={table.onPaginationChange}
              />
            </>
          ) : (
            <EmptyState icon={Wallet} title="No payments match this filter" message="Choose a different year or status." />
          )}
        </Tile>
      </Column>
    </Grid>
  );
}
