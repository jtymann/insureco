import { useMemo, useState } from 'react';
import {
  Grid,
  Column,
  Tile,
  Heading,
  Search,
  ContentSwitcher,
  Switch,
  Table,
  TableHead,
  TableRow,
  TableHeader,
  TableBody,
  TableCell,
  IconButton,
  FileUploaderDropContainer,
  FileUploaderItem,
} from '@carbon/react';
import { Folder, Document, Download } from '@carbon/icons-react';
import PortalPageHeader from '../components/portal/PortalPageHeader';
import EmptyState from '../components/portal/EmptyState';
import { documents as seedDocuments, DOCUMENT_CATEGORIES } from '../data/documentsData';
import { downloadBlob, downloadClientFile, formatFileSize, formatIsoDate, todayIsoDate } from '../utils/portalFormat';
import { matchesSearch } from '../utils/tableQuery';
import './DocumentsPage.scss';

const ACCEPTED_TYPES = ['.pdf', '.jpg', '.jpeg', '.png', '.zip'];

function previewText(doc) {
  return [
    doc.name,
    `Category: ${doc.category}`,
    `Uploaded: ${formatIsoDate(doc.uploaded)}`,
    `Size: ${formatFileSize(doc.size)}`,
    '',
    'Local preview only. This file was generated in the browser and is not stored on a server.',
  ].join('\n');
}

function downloadDocument(doc) {
  if (doc.file) {
    downloadBlob(doc.file.name, doc.file);
    return;
  }
  const previewName = doc.name.replace(/\.[^.]+$/, '') + '.txt';
  downloadClientFile(previewName, previewText(doc));
}

export default function DocumentsPage() {
  const [docs, setDocs] = useState(seedDocuments);
  const [uploads, setUploads] = useState([]);
  const [category, setCategory] = useState(DOCUMENT_CATEGORIES[0]);
  const [query, setQuery] = useState('');

  const rows = useMemo(
    () =>
      docs.filter(
        (doc) =>
          (category === 'All' || doc.category === category) && matchesSearch(doc, query, ['name'])
      ),
    [docs, category, query]
  );

  const handleAdd = (_event, { addedFiles }) => {
    const uploaded = todayIsoDate();
    const stamp = Date.now();
    const added = addedFiles.map((file, index) => ({
      id: `upload-${stamp}-${index}`,
      name: file.name,
      category: category === 'All' ? 'Policies' : category,
      uploaded,
      size: file.size,
      file,
    }));
    setDocs((current) => [...added, ...current]);
    setUploads((current) => [...current, ...added.map((doc) => ({ id: doc.id, name: doc.name }))]);
  };

  const handleDelete = (id) => {
    setUploads((current) => current.filter((item) => item.id !== id));
    setDocs((current) => current.filter((doc) => doc.id !== id));
  };

  return (
    <Grid fullWidth className="documents-page">
      <PortalPageHeader
        icon={Folder}
        title="Documents"
        subtitle="Access and manage your policies, claims, billing and identity files"
      />

      <Column lg={16} md={8} sm={4}>
        <Tile className="filters-tile">
          <div className="documents-toolbar">
            <ContentSwitcher
              size="md"
              selectedIndex={DOCUMENT_CATEGORIES.indexOf(category)}
              onChange={({ index }) => setCategory(DOCUMENT_CATEGORIES[index])}
            >
              {DOCUMENT_CATEGORIES.map((name) => (
                <Switch key={name} name={name} text={name} />
              ))}
            </ContentSwitcher>
            <Search
              size="md"
              labelText="Search documents"
              placeholder="Search documents"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onClear={() => setQuery('')}
            />
          </div>
        </Tile>
      </Column>

      <Column lg={16} md={8} sm={4}>
        <Tile className="data-tile">
          <div className="tile-header">
            <Heading className="tile-title">Documents ({rows.length})</Heading>
          </div>
          {rows.length > 0 ? (
            <Table size="lg">
              <TableHead>
                <TableRow>
                  <TableHeader>Name</TableHeader>
                  <TableHeader>Category</TableHeader>
                  <TableHeader>Uploaded</TableHeader>
                  <TableHeader>Size</TableHeader>
                  <TableHeader>
                    <span className="cds--visually-hidden">Actions</span>
                  </TableHeader>
                </TableRow>
              </TableHead>
              <TableBody>
                {rows.map((doc) => (
                  <TableRow key={doc.id}>
                    <TableCell>
                      <span className="doc-name">
                        <Document size={20} className="doc-icon" aria-hidden="true" />
                        {doc.name}
                      </span>
                    </TableCell>
                    <TableCell>{doc.category}</TableCell>
                    <TableCell>{formatIsoDate(doc.uploaded)}</TableCell>
                    <TableCell>{formatFileSize(doc.size)}</TableCell>
                    <TableCell className="download-cell">
                      <IconButton
                        kind="ghost"
                        size="sm"
                        label={`Download ${doc.name}`}
                        onClick={() => downloadDocument(doc)}
                      >
                        <Download />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <EmptyState
              icon={Document}
              title="No documents found"
              message="Try another category or search term."
            />
          )}
        </Tile>
      </Column>

      <Column lg={16} md={8} sm={4}>
        <Tile className="data-tile documents-upload">
          <div className="tile-header">
            <Heading className="tile-title">Upload documents</Heading>
          </div>
          <FileUploaderDropContainer
            labelText="Drag and drop files here or click to upload"
            multiple
            accept={ACCEPTED_TYPES}
            onAddFiles={handleAdd}
          />
          <p className="upload-hint">PDF, JPG, PNG, or ZIP. Files stay in this browser session.</p>
          <div className="upload-list">
            {uploads.map((upload) => (
              <FileUploaderItem
                key={upload.id}
                uuid={upload.id}
                name={upload.name}
                status="edit"
                iconDescription="Remove file"
                onDelete={() => handleDelete(upload.id)}
              />
            ))}
          </div>
        </Tile>
      </Column>
    </Grid>
  );
}
