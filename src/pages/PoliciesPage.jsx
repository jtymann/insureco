import { useMemo, useState } from 'react';
import {
  Grid,
  Column,
  Tile,
  Heading,
  Search,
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
import { DocumentBlank } from '@carbon/icons-react';
import PortalPageHeader from '../components/portal/PortalPageHeader';
import EmptyState from '../components/portal/EmptyState';
import StatusTag from '../components/portal/StatusTag';
import { policies } from '../data/policyData';
import { formatCurrency } from '../utils/businessHelpers';
import { formatIsoDate } from '../utils/portalFormat';
import { matchesSearch, uniqueSorted, withAllOption } from '../utils/tableQuery';
import { usePagedTable } from '../hooks/usePagedTable';
import './PoliciesPage.scss';

const COLUMNS = [
  { key: 'policyNumber', header: 'Policy #' },
  { key: 'type', header: 'Type' },
  { key: 'coverage', header: 'Coverage amount' },
  { key: 'premium', header: 'Premium' },
  { key: 'renewalDate', header: 'Renewal date' },
  { key: 'status', header: 'Status' },
];

const TYPE_OPTIONS = withAllOption(uniqueSorted(policies, 'type'), 'All Types');
const STATUS_OPTIONS = withAllOption(uniqueSorted(policies, 'status'), 'All Statuses');

const renderCell = (policy, key) => {
  switch (key) {
    case 'coverage':
      return formatCurrency(policy.coverage, false);
    case 'premium':
      return `${formatCurrency(policy.premium, false)}/yr`;
    case 'renewalDate':
      return formatIsoDate(policy.renewalDate);
    case 'status':
      return <StatusTag status={policy.status} size="sm" />;
    default:
      return policy[key];
  }
};

export default function PoliciesPage() {
  const [query, setQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  const filtered = useMemo(
    () =>
      policies.filter(
        (policy) =>
          matchesSearch(policy, query, ['policyNumber', 'type']) &&
          (typeFilter === 'all' || policy.type === typeFilter) &&
          (statusFilter === 'all' || policy.status === statusFilter)
      ),
    [query, typeFilter, statusFilter]
  );

  const table = usePagedTable(filtered, 5);
  const activeFilterCount =
    (query.trim() ? 1 : 0) + (typeFilter !== 'all' ? 1 : 0) + (statusFilter !== 'all' ? 1 : 0);

  const clearFilters = () => {
    setQuery('');
    setTypeFilter('all');
    setStatusFilter('all');
  };

  return (
    <Grid fullWidth className="policies-page">
      <PortalPageHeader
        icon={DocumentBlank}
        title="My Policies"
        subtitle="View and manage all of your insurance policies in one place"
      />

      <Column lg={16} md={8} sm={4}>
        <Tile className="filters-tile">
          <div className="filters-header">
            <Heading className="filters-title">Filter policies</Heading>
            {activeFilterCount > 0 && (
              <div className="filter-actions">
                <Tag type="blue" size="sm">
                  {activeFilterCount} active filter{activeFilterCount > 1 ? 's' : ''}
                </Tag>
                <Button kind="ghost" size="sm" onClick={clearFilters}>
                  Clear all
                </Button>
              </div>
            )}
          </div>
          <div className="filters-grid">
            <Search
              size="lg"
              placeholder="Search by policy number or type..."
              labelText="Search policies"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onClear={() => setQuery('')}
            />
            <Dropdown
              id="policy-type-filter"
              titleText="Policy type"
              label="Select type"
              items={TYPE_OPTIONS}
              itemToString={(item) => (item ? item.text : '')}
              selectedItem={TYPE_OPTIONS.find((item) => item.id === typeFilter)}
              onChange={({ selectedItem }) => {
                if (selectedItem) setTypeFilter(selectedItem.id);
              }}
            />
            <Dropdown
              id="policy-status-filter"
              titleText="Status"
              label="Select status"
              items={STATUS_OPTIONS}
              itemToString={(item) => (item ? item.text : '')}
              selectedItem={STATUS_OPTIONS.find((item) => item.id === statusFilter)}
              onChange={({ selectedItem }) => {
                if (selectedItem) setStatusFilter(selectedItem.id);
              }}
            />
          </div>
        </Tile>
      </Column>

      <Column lg={16} md={8} sm={4}>
        <Tile className="data-tile">
          <div className="tile-header">
            <Heading className="tile-title">Policies ({table.total})</Heading>
          </div>
          {table.total > 0 ? (
            <>
              <Table size="lg">
                <TableHead>
                  <TableRow>
                    {COLUMNS.map((column) => (
                      <TableHeader
                        key={column.key}
                        isSortable
                        isSortHeader={table.sort.key === column.key}
                        sortDirection={table.sort.key === column.key ? table.sort.direction : 'NONE'}
                        onClick={() => table.onSort(column.key)}
                      >
                        {column.header}
                      </TableHeader>
                    ))}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {table.rows.map((policy) => (
                    <TableRow key={policy.id}>
                      {COLUMNS.map((column) => (
                        <TableCell key={column.key}>{renderCell(policy, column.key)}</TableCell>
                      ))}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              <Pagination
                page={table.page}
                pageSize={table.pageSize}
                pageSizes={[5, 10, 20]}
                totalItems={table.total}
                onChange={table.onPaginationChange}
              />
            </>
          ) : (
            <EmptyState
              icon={DocumentBlank}
              title="No policies found"
              message="Try adjusting your filters or search term"
              actionLabel="Clear filters"
              onAction={clearFilters}
            />
          )}
        </Tile>
      </Column>
    </Grid>
  );
}
