import React, { useState, useMemo } from 'react';
import {
  Grid,
  Column,
  Tile,
  Button,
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
  FileUploaderDropContainer,
  InlineNotification,
} from '@carbon/react';
import { Document, DocumentPdf, Image, Download, DocumentBlank, Csv } from '@carbon/icons-react';
import { documents as seedDocuments, documentCategories } from '../data/documentsData';
import './DocumentsPage.scss';

const CATEGORIES = ['All', ...documentCategories];

const FILE_ICONS = { pdf: DocumentPdf, image: Image, doc: Document, sheet: Csv };

const formatDate = (iso) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });

const formatSize = (bytes) => (bytes >= 1048576 ? `${(bytes / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`);

const inferFileType = (name) => {
  const ext = name.split('.').pop().toLowerCase();
  if (ext === 'pdf') return 'pdf';
  if (['png', 'jpg', 'jpeg', 'gif'].includes(ext)) return 'image';
  if (['csv', 'xls', 'xlsx'].includes(ext)) return 'sheet';
  return 'doc';
};

export default function DocumentsPage() {
  const [docs, setDocs] = useState(seedDocuments);
  const [category, setCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [uploadedCount, setUploadedCount] = useState(0);

  const filtered = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    return docs.filter(
      (d) => (category === 'All' || d.category === category) && (!term || d.name.toLowerCase().includes(term))
    );
  }, [docs, category, searchTerm]);

  const handleAddFiles = (_event, { addedFiles }) => {
    const today = new Date().toISOString().slice(0, 10);
    const added = addedFiles.map((file, i) => ({
      id: `DOC-UP-${Date.now()}-${i}`,
      name: file.name,
      category: 'Other',
      fileType: inferFileType(file.name),
      size: formatSize(file.size),
      uploadedDate: today,
    }));
    setDocs((prev) => [...added, ...prev]);
    setUploadedCount(added.length);
  };

  const handleDownload = (doc) => {
    const blob = new Blob([`Sample content for ${doc.name}`], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = doc.name;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <Grid fullWidth className="documents-page">
      <Column lg={16} md={8} sm={4} className="page-header">
        <div className="header-text">
          <DocumentBlank size={32} className="page-icon" />
          <div>
            <Heading className="page-title">Documents</Heading>
            <p className="page-subtitle">Access, download, and upload your insurance documents</p>
          </div>
        </div>
      </Column>

      <Column lg={16} md={8} sm={4}>
        <Tile className="upload-tile">
          <Heading className="tile-title">Upload documents</Heading>
          <p className="tile-description">Files are added to the Other category and are not sent to a server.</p>
          <FileUploaderDropContainer
            labelText="Drag and drop files here or click to upload"
            accept={['.pdf', '.png', '.jpg', '.jpeg', '.doc', '.docx', '.csv', '.xlsx']}
            multiple
            onAddFiles={handleAddFiles}
          />
          {uploadedCount > 0 && (
            <InlineNotification
              kind="success"
              lowContrast
              hideCloseButton
              title="Upload complete"
              subtitle={`${uploadedCount} file${uploadedCount > 1 ? 's' : ''} added to your documents.`}
            />
          )}
        </Tile>
      </Column>

      <Column lg={16} md={8} sm={4}>
        <Tile className="data-tile">
          <div className="tile-header">
            <Heading className="tile-title">All Documents ({filtered.length})</Heading>
          </div>
          <div className="toolbar">
            <div className="switcher-wrap">
              <ContentSwitcher
                size="md"
                selectedIndex={CATEGORIES.indexOf(category)}
                onChange={({ name }) => setCategory(name)}
              >
                {CATEGORIES.map((c) => (
                  <Switch key={c} name={c} text={c} />
                ))}
              </ContentSwitcher>
            </div>
            <Search
              size="md"
              placeholder="Search documents..."
              labelText="Search documents"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onClear={() => setSearchTerm('')}
            />
          </div>
          {filtered.length > 0 ? (
            <div className="table-scroll">
              <Table size="lg">
                <TableHead>
                  <TableRow>
                    <TableHeader>Name</TableHeader>
                    <TableHeader>Category</TableHeader>
                    <TableHeader>Size</TableHeader>
                    <TableHeader>Uploaded</TableHeader>
                    <TableHeader aria-label="Actions" />
                  </TableRow>
                </TableHead>
                <TableBody>
                  {filtered.map((d) => {
                    const Icon = FILE_ICONS[d.fileType] || Document;
                    return (
                      <TableRow key={d.id}>
                        <TableCell>
                          <span className="file-name">
                            <Icon size={20} className="file-icon" />
                            {d.name}
                          </span>
                        </TableCell>
                        <TableCell>{d.category}</TableCell>
                        <TableCell>{d.size}</TableCell>
                        <TableCell>{formatDate(d.uploadedDate)}</TableCell>
                        <TableCell>
                          <Button
                            kind="ghost"
                            size="sm"
                            hasIconOnly
                            renderIcon={Download}
                            iconDescription={`Download ${d.name}`}
                            onClick={() => handleDownload(d)}
                          />
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          ) : (
            <div className="empty-state">
              <DocumentBlank size={48} />
              <h4>No documents found</h4>
              <p>Try a different category or search term</p>
              <Button kind="tertiary" onClick={() => { setCategory('All'); setSearchTerm(''); }}>
                Clear filters
              </Button>
            </div>
          )}
        </Tile>
      </Column>
    </Grid>
  );
}
