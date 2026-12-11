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
  TableContainer,
  Pagination,
} from '@carbon/react';
import { DocumentBlank } from '@carbon/icons-react';
import policyData from '../data/policyData';
import './PoliciesPage.scss';

const TYPE_ITEMS = ['All Types', 'Auto', 'Home', 'Life', 'Umbrella'];
const STATUS_ITEMS = ['All Statuses', 'Active', 'Pending', 'Expired'];
const STATUS_TAG = { Active: 'green', Pending: 'blue', Expired: 'gray' };

const COLUMNS = [
  { key: 'policyNumber', header: 'Policy #' },
  { key: 'type', header: 'Type' },
  { key: 'coverage', header: 'Coverage amount' },
  { key: 'premium', header: 'Premium' },
  { key: 'renewalDate', header: 'Renewal date' },
  { key: 'status', header: 'Status' },
];

const formatCurrency = (n) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n);

const formatDate = (iso) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });

export default function PoliciesPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState(TYPE_ITEMS[0]);
  const [statusFilter, setStatusFilter] = useState(STATUS_ITEMS[0]);
  const [sort, setSort] = useState({ key: null, direction: 'NONE' });
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);

  const filtered = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    const rows = policyData.filter((p) => {
      const searchMatch =
        !term || p.policyNumber.toLowerCase().includes(term) || p.type.toLowerCase().includes(term);
      const typeMatch = typeFilter === TYPE_ITEMS[0] || p.type === typeFilter;
      const statusMatch = statusFilter === STATUS_ITEMS[0] || p.status === statusFilter;
      return searchMatch && typeMatch && statusMatch;
    });
    if (sort.key && sort.direction !== 'NONE') {
      const dir = sort.direction === 'ASC' ? 1 : -1;
      rows.sort((a, b) => {
        const av = a[sort.key];
        const bv = b[sort.key];
        if (typeof av === 'number') return (av - bv) * dir;
        return String(av).localeCompare(String(bv)) * dir;
      });
    }
    return rows;
  }, [searchTerm, typeFilter, statusFilter, sort]);

  const pageRows = filtered.slice((page - 1) * pageSize, page * pageSize);

  const handleSort = (key) => {
    setPage(1);
    setSort((prev) => {
      if (prev.key !== key) return { key, direction: 'ASC' };
      if (prev.direction === 'ASC') return { key, direction: 'DESC' };
      return { key: null, direction: 'NONE' };
    });
  };

  const handleClear = () => {
    setSearchTerm('');
    setTypeFilter(TYPE_ITEMS[0]);
    setStatusFilter(STATUS_ITEMS[0]);
    setPage(1);
  };

  const renderCell = (policy, key) => {
    switch (key) {
      case 'coverage':
        return formatCurrency(policy.coverage);
      case 'premium':
        return `${formatCurrency(policy.premium)}/yr`;
      case 'renewalDate':
        return formatDate(policy.renewalDate);
      case 'status':
        return (
          <Tag type={STATUS_TAG[policy.status]} size="sm">
            {policy.status}
          </Tag>
        );
      default:
        return policy[key];
    }
  };

  return (
    <Grid fullWidth className="policies-page">
      <Column lg={16} md={8} sm={4} className="page-header">
        <Heading className="page-title">My Policies</Heading>
        <p className="page-subtitle">View and manage all of your insurance policies in one place</p>
      </Column>

      <Column lg={16} md={8} sm={4}>
        <Tile className="filters-tile">
          <div className="filters-grid">
            <Search
              size="lg"
              placeholder="Search by policy number or type..."
              labelText="Search policies"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setPage(1);
              }}
              onClear={() => setSearchTerm('')}
            />
            <Dropdown
              id="policy-type-filter"
              titleText="Policy type"
              label="Select type"
              items={TYPE_ITEMS}
              selectedItem={typeFilter}
              onChange={({ selectedItem }) => {
                setTypeFilter(selectedItem);
                setPage(1);
              }}
            />
            <Dropdown
              id="policy-status-filter"
              titleText="Status"
              label="Select status"
              items={STATUS_ITEMS}
              selectedItem={statusFilter}
              onChange={({ selectedItem }) => {
                setStatusFilter(selectedItem);
                setPage(1);
              }}
            />
          </div>
        </Tile>
      </Column>

      <Column lg={16} md={8} sm={4}>
        <Tile className="data-tile">
          {filtered.length > 0 ? (
            <>
              <TableContainer title={`Policies (${filtered.length})`}>
                <Table size="lg">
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
                    {pageRows.map((policy) => (
                      <TableRow key={policy.id}>
                        {COLUMNS.map((col) => (
                          <TableCell key={col.key}>{renderCell(policy, col.key)}</TableCell>
                        ))}
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
              <Pagination
                page={page}
                pageSize={pageSize}
                pageSizes={[5, 10, 20]}
                totalItems={filtered.length}
                onChange={({ page: p, pageSize: ps }) => {
                  setPage(p);
                  setPageSize(ps);
                }}
              />
            </>
          ) : (
            <div className="empty-state">
              <DocumentBlank size={48} />
              <h4>No policies found</h4>
              <p>Try adjusting your filters or search term</p>
              <Button kind="tertiary" onClick={handleClear}>
                Clear filters
              </Button>
            </div>
          )}
        </Tile>
      </Column>
    </Grid>
  );
}
