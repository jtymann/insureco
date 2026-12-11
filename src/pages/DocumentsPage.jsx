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
  FileUploaderItem,
} from '@carbon/react';
import { Document, DocumentPdf, Image, Download } from '@carbon/icons-react';
import { documents, documentCategories } from '../data/documentsData';
import { formatDate } from '../utils/businessHelpers';
import './DocumentsPage.scss';

const categories = ['All', ...documentCategories];

const FILE_ICONS = { pdf: DocumentPdf, image: Image };

export default function DocumentsPage() {
  const [categoryIndex, setCategoryIndex] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [uploads, setUploads] = useState([]);

  const filtered = useMemo(() => {
    const category = categories[categoryIndex];
    const term = searchTerm.toLowerCase();
    return documents.filter(
      (d) => (category === 'All' || d.category === category) && (!term || d.name.toLowerCase().includes(term))
    );
  }, [categoryIndex, searchTerm]);

  // Mock download: generates a placeholder text file client-side
  const handleDownload = (doc) => {
    const blob = new Blob([`Mock document: ${doc.name}\n`], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${doc.name}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleAddFiles = (_event, { addedFiles }) => {
    setUploads((cur) => [
      ...cur,
      ...addedFiles.map((file) => ({ uid: `${file.name}-${file.size}-${Date.now()}`, name: file.name })),
    ]);
  };

  return (
    <Grid fullWidth className="documents-page">
      <Column lg={16} md={8} sm={4} className="page-header">
        <div className="header-text">
          <Document size={32} className="page-icon" />
          <div>
            <Heading className="page-title">Documents</Heading>
            <p className="page-subtitle">Access your policy documents, claim files and statements</p>
          </div>
        </div>
      </Column>

      <Column lg={16} md={8} sm={4}>
        <Tile className="filters-tile">
          <div className="filters-grid">
            <ContentSwitcher
              size="md"
              selectedIndex={categoryIndex}
              onChange={({ index }) => setCategoryIndex(index)}
            >
              {categories.map((c) => (
                <Switch key={c} name={c} text={c} />
              ))}
            </ContentSwitcher>
            <Search
              size="lg"
              placeholder="Search documents..."
              labelText="Search documents"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onClear={() => setSearchTerm('')}
            />
          </div>
        </Tile>
      </Column>

      <Column lg={16} md={8} sm={4}>
        <Tile className="data-tile">
          <div className="tile-header">
            <Heading className="tile-title">Your Documents ({filtered.length})</Heading>
          </div>
          {filtered.length > 0 ? (
            <Table size="lg" aria-label="Documents">
              <TableHead>
                <TableRow>
                  <TableHeader>Name</TableHeader>
                  <TableHeader>Category</TableHeader>
                  <TableHeader>Size</TableHeader>
                  <TableHeader>Date</TableHeader>
                  <TableHeader>Download</TableHeader>
                </TableRow>
              </TableHead>
              <TableBody>
                {filtered.map((doc) => {
                  const Icon = FILE_ICONS[doc.fileType] || Document;
                  return (
                    <TableRow key={doc.id}>
                      <TableCell>
                        <span className="file-name"><Icon size={20} />{doc.name}</span>
                      </TableCell>
                      <TableCell>{doc.category}</TableCell>
                      <TableCell>{doc.size}</TableCell>
                      <TableCell>{formatDate(doc.date)}</TableCell>
                      <TableCell>
                        <Button
                          kind="ghost"
                          size="sm"
                          hasIconOnly
                          renderIcon={Download}
                          iconDescription={`Download ${doc.name}`}
                          tooltipPosition="left"
                          onClick={() => handleDownload(doc)}
                        />
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          ) : (
            <div className="empty-state">
              <Document size={48} />
              <h4>No documents found</h4>
              <p>Try a different category or search term</p>
            </div>
          )}
        </Tile>
      </Column>

      <Column lg={16} md={8} sm={4}>
        <Tile className="upload-tile">
          <div className="tile-header">
            <Heading className="tile-title">Upload a Document</Heading>
          </div>
          <p className="upload-note">Files are kept in your browser only and are not sent to a server.</p>
          <FileUploaderDropContainer
            labelText="Drag and drop files here or click to upload"
            multiple
            accept={['.pdf', '.jpg', '.jpeg', '.png', '.docx']}
            onAddFiles={handleAddFiles}
          />
          {uploads.map((u) => (
            <FileUploaderItem
              key={u.uid}
              name={u.name}
              status="edit"
              onDelete={() => setUploads((cur) => cur.filter((x) => x.uid !== u.uid))}
            />
          ))}
        </Tile>
      </Column>
    </Grid>
  );
}
