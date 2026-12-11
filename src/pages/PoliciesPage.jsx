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
import { DocumentMultiple_01 } from '@carbon/icons-react';
import { policies, policyTypes, policyStatuses } from '../data/policyData';
import './PoliciesPage.scss';

const STATUS_TAG = { Active: 'green', Pending: 'blue', Expired: 'gray' };

const COLUMNS = [
  { key: 'id', header: 'Policy #' },
  { key: 'type', header: 'Type' },
  { key: 'holder', header: 'Policyholder' },
  { key: 'status', header: 'Status' },
  { key: 'premium', header: 'Premium' },
  { key: 'expirationDate', header: 'Expires' },
];

const typeItems = ['All types', ...policyTypes];
const statusItems = ['All statuses', ...policyStatuses];

const formatCurrency = (n) => `$${n.toLocaleString()}/mo`;
const formatDate = (iso) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });

export default function PoliciesPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState(typeItems[0]);
  const [statusFilter, setStatusFilter] = useState(statusItems[0]);
  const [sort, setSort] = useState({ key: 'id', direction: 'ASC' });
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);

  const filtered = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    const rows = policies.filter((p) => {
      const searchMatch =
        !term || p.id.toLowerCase().includes(term) || p.holder.toLowerCase().includes(term) || p.type.toLowerCase().includes(term);
      const typeMatch = typeFilter === typeItems[0] || p.type === typeFilter;
      const statusMatch = statusFilter === statusItems[0] || p.status === statusFilter;
      return searchMatch && typeMatch && statusMatch;
    });
    const dir = sort.direction === 'ASC' ? 1 : -1;
    return [...rows].sort((a, b) => {
      const av = a[sort.key];
      const bv = b[sort.key];
      if (typeof av === 'number') return (av - bv) * dir;
      return String(av).localeCompare(String(bv)) * dir;
    });
  }, [searchTerm, typeFilter, statusFilter, sort]);

  const pageRows = filtered.slice((page - 1) * pageSize, page * pageSize);
  const activeFilters = (searchTerm ? 1 : 0) + (typeFilter !== typeItems[0] ? 1 : 0) + (statusFilter !== statusItems[0] ? 1 : 0);

  const resetPage = () => setPage(1);

  const clearFilters = () => {
    setSearchTerm('');
    setTypeFilter(typeItems[0]);
    setStatusFilter(statusItems[0]);
    resetPage();
  };

  const handleSort = (key) => {
    setSort((prev) => ({ key, direction: prev.key === key && prev.direction === 'ASC' ? 'DESC' : 'ASC' }));
    resetPage();
  };

  return (
    <Grid fullWidth className="policies-page">
      <Column lg={16} md={8} sm={4} className="page-header">
        <div className="header-text">
          <DocumentMultiple_01 size={32} className="page-icon" />
          <div>
            <Heading className="page-title">Policies</Heading>
            <p className="page-subtitle">View and manage all of your insurance policies</p>
          </div>
        </div>
      </Column>

      <Column lg={16} md={8} sm={4}>
        <Tile className="filters-tile">
          <div className="filters-header">
            <Heading className="filters-title">Filter Policies</Heading>
            {activeFilters > 0 && (
              <div className="filter-actions">
                <Tag type="blue" size="sm">{activeFilters} active filter{activeFilters > 1 ? 's' : ''}</Tag>
                <Button kind="ghost" size="sm" onClick={clearFilters}>Clear all</Button>
              </div>
            )}
          </div>
          <div className="filters-grid">
            <Search
              size="lg"
              placeholder="Search by policy number, holder, or type..."
              labelText="Search policies"
              value={searchTerm}
              onChange={(e) => { setSearchTerm(e.target.value); resetPage(); }}
              onClear={() => { setSearchTerm(''); resetPage(); }}
            />
            <Dropdown
              id="policy-type-filter"
              titleText="Type"
              label="Select type"
              items={typeItems}
              selectedItem={typeFilter}
              onChange={({ selectedItem }) => { setTypeFilter(selectedItem); resetPage(); }}
            />
            <Dropdown
              id="policy-status-filter"
              titleText="Status"
              label="Select status"
              items={statusItems}
              selectedItem={statusFilter}
              onChange={({ selectedItem }) => { setStatusFilter(selectedItem); resetPage(); }}
            />
          </div>
        </Tile>
      </Column>

      <Column lg={16} md={8} sm={4}>
        <Tile className="data-tile">
          <div className="tile-header">
            <Heading className="tile-title">All Policies ({filtered.length})</Heading>
          </div>
          {filtered.length > 0 ? (
            <>
              <div className="table-scroll">
                <Table size="lg" useZebraStyles={false}>
                  <TableHead>
                    <TableRow>
                      {COLUMNS.map((col) => (
                        <TableHeader
                          key={col.key}
                          isSortable
                          isSortHeader={sort.key === col.key}
                          sortDirection={sort.key === col.key ? sort.direction : 'NONE'}
                          onClick={() => handleSort(col.key)}
                        >
                          {col.header}
                        </TableHeader>
                      ))}
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {pageRows.map((p) => (
                      <TableRow key={p.id}>
                        <TableCell>{p.id}</TableCell>
                        <TableCell>{p.type}</TableCell>
                        <TableCell>{p.holder}</TableCell>
                        <TableCell><Tag type={STATUS_TAG[p.status]} size="md">{p.status}</Tag></TableCell>
                        <TableCell>{formatCurrency(p.premium)}</TableCell>
                        <TableCell>{formatDate(p.expirationDate)}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
              <Pagination
                page={page}
                pageSize={pageSize}
                pageSizes={[5, 10, 20]}
                totalItems={filtered.length}
                onChange={({ page: p, pageSize: s }) => { setPage(p); setPageSize(s); }}
              />
            </>
          ) : (
            <div className="empty-state">
              <DocumentMultiple_01 size={48} />
              <h4>No policies found</h4>
              <p>Try adjusting your filters or search term</p>
              <Button kind="tertiary" onClick={clearFilters}>Clear filters</Button>
            </div>
          )}
        </Tile>
      </Column>
    </Grid>
  );
}
