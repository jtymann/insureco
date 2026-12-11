import React, { useState, useMemo } from 'react';
import {
  Grid,
  Column,
  Heading,
  Search,
  ContentSwitcher,
  Switch,
  DataTable,
  Table,
  TableHead,
  TableRow,
  TableHeader,
  TableBody,
  TableCell,
  TableContainer,
  IconButton,
  FileUploaderDropContainer,
  FileUploaderItem,
} from '@carbon/react';
import { Document, Download } from '@carbon/icons-react';
import documentsData from '../data/documentsData';
import './DocumentsPage.scss';

const CATEGORIES = ['All', 'Policies', 'Claims', 'Billing', 'ID'];

const headers = [
  { key: 'name', header: 'Name' },
  { key: 'category', header: 'Category' },
  { key: 'uploaded', header: 'Uploaded' },
  { key: 'size', header: 'Size' },
  { key: 'download', header: '' },
];

const formatSize = (bytes) => {
  if (bytes >= 1048576) return `${(bytes / 1048576).toFixed(1)} MB`;
  return `${Math.max(1, Math.round(bytes / 1024))} KB`;
};

const formatDate = (iso) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

export default function DocumentsPage() {
  const [docs, setDocs] = useState(documentsData);
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [uploads, setUploads] = useState([]);

  const rows = useMemo(() => {
    const term = search.trim().toLowerCase();
    return docs
      .filter((d) => category === 'All' || d.category === category)
      .filter((d) => !term || d.name.toLowerCase().includes(term))
      .map((d) => ({ ...d, id: d.id }));
  }, [docs, category, search]);

  const byId = useMemo(
    () => Object.fromEntries(docs.map((d) => [d.id, d])),
    [docs]
  );

  const handleAdd = (event, { addedFiles }) => {
    const today = new Date().toISOString().slice(0, 10);
    const stamp = Date.now();
    const added = addedFiles.map((file, i) => ({
      id: `upload-${stamp}-${i}`,
      name: file.name,
      category: category === 'All' ? 'Policies' : category,
      uploaded: today,
      size: file.size,
    }));
    setDocs((prev) => [...added, ...prev]);
    setUploads((prev) => [
      ...prev,
      ...added.map((a) => ({ id: a.id, name: a.name })),
    ]);
  };

  const handleDelete = (id) => {
    setUploads((prev) => prev.filter((u) => u.id !== id));
    setDocs((prev) => prev.filter((d) => d.id !== id));
  };

  return (
    <Grid fullWidth className="documents-page">
      <Column lg={16} md={8} sm={4} className="page-header">
        <Heading className="page-title">Documents</Heading>
        <p className="page-subtitle">
          Access and manage your policies, claims, billing and identity files
        </p>
      </Column>

      <Column lg={16} md={8} sm={4} className="documents-toolbar">
        <ContentSwitcher
          size="md"
          selectedIndex={CATEGORIES.indexOf(category)}
          onChange={({ name }) => setCategory(name)}
        >
          {CATEGORIES.map((c) => (
            <Switch key={c} name={c} text={c} />
          ))}
        </ContentSwitcher>
        <Search
          size="md"
          labelText="Search documents"
          placeholder="Search documents"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onClear={() => setSearch('')}
        />
      </Column>

      <Column lg={16} md={8} sm={4} className="documents-table">
        <DataTable rows={rows} headers={headers}>
          {({ rows: tableRows, headers: tableHeaders, getTableProps, getHeaderProps, getRowProps }) => (
            <TableContainer>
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
                  {tableRows.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={headers.length} className="empty-cell">
                        No documents found
                      </TableCell>
                    </TableRow>
                  ) : (
                    tableRows.map((row) => {
                      const doc = byId[row.id];
                      const { key, ...rowProps } = getRowProps({ row });
                      return (
                        <TableRow key={key} {...rowProps}>
                          <TableCell>
                            <span className="doc-name">
                              <Document size={20} className="doc-icon" />
                              {doc.name}
                            </span>
                          </TableCell>
                          <TableCell>{doc.category}</TableCell>
                          <TableCell>{formatDate(doc.uploaded)}</TableCell>
                          <TableCell>{formatSize(doc.size)}</TableCell>
                          <TableCell className="download-cell">
                            <IconButton
                              kind="ghost"
                              size="sm"
                              label={`Download ${doc.name}`}
                            >
                              <Download />
                            </IconButton>
                          </TableCell>
                        </TableRow>
                      );
                    })
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </DataTable>
      </Column>

      <Column lg={16} md={8} sm={4} className="documents-upload">
        <p className="upload-title">Upload documents</p>
        <FileUploaderDropContainer
          labelText="Drag and drop files here or click to upload"
          multiple
          accept={['.pdf', '.jpg', '.jpeg', '.png', '.zip']}
          onAddFiles={handleAdd}
        />
        <div className="upload-list">
          {uploads.map((u) => (
            <FileUploaderItem
              key={u.id}
              name={u.name}
              status="complete"
              onDelete={() => handleDelete(u.id)}
            />
          ))}
        </div>
      </Column>
    </Grid>
  );
}
