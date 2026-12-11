import React, { useState, useMemo } from 'react';
import {
  Grid,
  Column,
  Tile,
  Button,
  Heading,
  Search,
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
import { Policy } from '@carbon/icons-react';
import { policies, policyTypes, policyStatuses } from '../data/policyData';
import { formatCurrency, formatDate } from '../utils/businessHelpers';
import './PoliciesPage.scss';

export const STATUS_TAG_TYPE = { Active: 'green', Pending: 'blue', Expired: 'gray' };

const typeItems = [{ id: 'all', text: 'All Types' }, ...policyTypes.map((t) => ({ id: t, text: t }))];
const statusItems = [{ id: 'all', text: 'All Statuses' }, ...policyStatuses.map((s) => ({ id: s, text: s }))];

const columns = [
  { key: 'id', header: 'Policy #' },
  { key: 'name', header: 'Policy' },
  { key: 'type', header: 'Type' },
  { key: 'status', header: 'Status' },
  { key: 'premium', header: 'Annual Premium' },
  { key: 'coverage', header: 'Coverage' },
  { key: 'endDate', header: 'Renews / Ends' },
];

export default function PoliciesPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sort, setSort] = useState({ key: 'id', dir: 'ASC' });
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);

  const filtered = useMemo(() => {
    const term = searchTerm.toLowerCase();
    const rows = policies.filter(
      (p) =>
        (!term || p.name.toLowerCase().includes(term) || p.id.toLowerCase().includes(term)) &&
        (typeFilter === 'all' || p.type === typeFilter) &&
        (statusFilter === 'all' || p.status === statusFilter)
    );
    const dir = sort.dir === 'ASC' ? 1 : -1;
    return [...rows].sort((a, b) => {
      const av = a[sort.key];
      const bv = b[sort.key];
      return (av < bv ? -1 : av > bv ? 1 : 0) * dir;
    });
  }, [searchTerm, typeFilter, statusFilter, sort]);

  const pageRows = filtered.slice((page - 1) * pageSize, page * pageSize);
  const hasFilters = searchTerm || typeFilter !== 'all' || statusFilter !== 'all';

  const clearFilters = () => {
    setSearchTerm('');
    setTypeFilter('all');
    setStatusFilter('all');
    setPage(1);
  };

  const handleSort = (key) => {
    setSort((s) => ({ key, dir: s.key === key && s.dir === 'ASC' ? 'DESC' : 'ASC' }));
  };

  const renderCell = (row, key) => {
    switch (key) {
      case 'status':
        return <Tag type={STATUS_TAG_TYPE[row.status]} size="sm">{row.status}</Tag>;
      case 'premium':
      case 'coverage':
        return formatCurrency(row[key], false);
      case 'endDate':
        return formatDate(row.endDate);
      default:
        return row[key];
    }
  };

  return (
    <Grid fullWidth className="policies-page">
      <Column lg={16} md={8} sm={4} className="page-header">
        <div className="header-text">
          <Policy size={32} className="page-icon" />
          <div>
            <Heading className="page-title">Policies</Heading>
            <p className="page-subtitle">View and manage all of your insurance policies</p>
          </div>
        </div>
      </Column>

      <Column lg={16} md={8} sm={4}>
        <Tile className="filters-tile">
          <div className="filters-grid">
            <Search
              size="lg"
              placeholder="Search by policy name or number..."
              labelText="Search policies"
              value={searchTerm}
              onChange={(e) => { setSearchTerm(e.target.value); setPage(1); }}
              onClear={() => { setSearchTerm(''); setPage(1); }}
            />
            <Dropdown
              id="policy-type-filter"
              titleText="Type"
              label="Select type"
              items={typeItems}
              itemToString={(i) => (i ? i.text : '')}
              selectedItem={typeItems.find((i) => i.id === typeFilter)}
              onChange={({ selectedItem }) => { setTypeFilter(selectedItem.id); setPage(1); }}
            />
            <Dropdown
              id="policy-status-filter"
              titleText="Status"
              label="Select status"
              items={statusItems}
              itemToString={(i) => (i ? i.text : '')}
              selectedItem={statusItems.find((i) => i.id === statusFilter)}
              onChange={({ selectedItem }) => { setStatusFilter(selectedItem.id); setPage(1); }}
            />
          </div>
        </Tile>
      </Column>

      <Column lg={16} md={8} sm={4}>
        <Tile className="data-tile">
          <div className="tile-header">
            <Heading className="tile-title">Your Policies ({filtered.length})</Heading>
          </div>
          {filtered.length > 0 ? (
            <>
              <Table size="lg" aria-label="Policies">
                <TableHead>
                  <TableRow>
                    {columns.map((col) => (
                      <TableHeader
                        key={col.key}
                        isSortable
                        isSortHeader={sort.key === col.key}
                        sortDirection={sort.key === col.key ? sort.dir : 'NONE'}
                        onClick={() => handleSort(col.key)}
                      >
                        {col.header}
                      </TableHeader>
                    ))}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {pageRows.map((row) => (
                    <TableRow key={row.id}>
                      {columns.map((col) => (
                        <TableCell key={col.key}>{renderCell(row, col.key)}</TableCell>
                      ))}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              <Pagination
                page={page}
                pageSize={pageSize}
                pageSizes={[5, 10, 20]}
                totalItems={filtered.length}
                onChange={({ page: p, pageSize: ps }) => { setPage(p); setPageSize(ps); }}
              />
            </>
          ) : (
            <div className="empty-state">
              <Policy size={48} />
              <h4>No policies found</h4>
              <p>Try adjusting your filters or search term</p>
              {hasFilters && <Button kind="tertiary" onClick={clearFilters}>Clear filters</Button>}
            </div>
          )}
        </Tile>
      </Column>
    </Grid>
  );
}
