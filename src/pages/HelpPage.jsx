import React, { useState, useMemo } from 'react';
import {
  Grid,
  Column,
  Tile,
  Heading,
  Button,
  Search,
  TextInput,
  TextArea,
  Accordion,
  AccordionItem,
  InlineNotification,
} from '@carbon/react';
import { Help, Phone, Email, Time } from '@carbon/icons-react';
import './HelpPage.scss';

const FAQS = [
  { id: 'f1', category: 'Policies', question: 'How do I add a new policy?', answer: 'Start a new quote from the sign-up flow, or contact an agent to add coverage to your existing account.' },
  { id: 'f2', category: 'Policies', question: 'When does my policy renew?', answer: 'Each policy shows its expiration date on the Policies page. We send a reminder 30 days before renewal.' },
  { id: 'f3', category: 'Policies', question: 'Can I change my coverage mid-term?', answer: 'Yes. Contact support to update coverage limits or deductibles and we will adjust your premium accordingly.' },
  { id: 'f4', category: 'Claims', question: 'How do I file a claim?', answer: 'Use the file a claim option from your dashboard, or call our claims line. Have your policy number and photos ready.' },
  { id: 'f5', category: 'Claims', question: 'How long does a claim take?', answer: 'Simple claims are often resolved in under a week. Complex claims may take longer while an adjuster reviews them.' },
  { id: 'f6', category: 'Billing', question: 'How do I turn on autopay?', answer: 'Go to the Billing page and switch on the Autopay toggle. Payments will be taken on each due date.' },
  { id: 'f7', category: 'Billing', question: 'What payment methods do you accept?', answer: 'We accept major credit and debit cards as well as direct bank transfers.' },
  { id: 'f8', category: 'Account', question: 'How do I update my contact details?', answer: 'Open Settings and edit your name, email, or phone number on the Profile tab.' },
  { id: 'f9', category: 'Account', question: 'Can I switch to dark mode?', answer: 'Yes. Use the theme toggle in the header, or choose a theme on the Appearance tab in Settings.' },
];

const CONTACTS = [
  { id: 'phone', icon: Phone, title: 'Phone', value: '1-800-555-0199', detail: 'Mon-Fri, 8am-8pm' },
  { id: 'email', icon: Email, title: 'Email', value: 'support@insureco.example', detail: 'We reply within one business day' },
  { id: 'hours', icon: Time, title: 'Claims line', value: '24/7', detail: '1-800-555-0123' },
];

const EMPTY_FORM = { name: '', email: '', message: '' };

export default function HelpPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [form, setForm] = useState(EMPTY_FORM);
  const [sent, setSent] = useState(false);

  const grouped = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    const matches = FAQS.filter(
      (f) => !term || f.question.toLowerCase().includes(term) || f.answer.toLowerCase().includes(term)
    );
    return matches.reduce((acc, f) => {
      (acc[f.category] = acc[f.category] || []).push(f);
      return acc;
    }, {});
  }, [searchTerm]);
  const categories = Object.keys(grouped);

  const handleChange = (field) => (e) => setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setForm(EMPTY_FORM);
  };

  return (
    <Grid fullWidth className="help-page">
      <Column lg={16} md={8} sm={4} className="page-header">
        <div className="header-text">
          <Help size={32} className="page-icon" />
          <div>
            <Heading className="page-title">Help &amp; FAQ</Heading>
            <p className="page-subtitle">Find answers or get in touch with our team</p>
          </div>
        </div>
      </Column>

      {CONTACTS.map((c) => {
        const Icon = c.icon;
        return (
          <Column key={c.id} lg={5} md={4} sm={4}>
            <Tile className="contact-tile">
              <Icon size={24} className="contact-icon" />
              <p className="contact-title">{c.title}</p>
              <p className="contact-value">{c.value}</p>
              <p className="contact-detail">{c.detail}</p>
            </Tile>
          </Column>
        );
      })}

      <Column lg={9} md={8} sm={4}>
        <Tile className="data-tile">
          <div className="tile-header">
            <Heading className="tile-title">Frequently asked questions</Heading>
          </div>
          <Search
            size="lg"
            placeholder="Search questions..."
            labelText="Search FAQ"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onClear={() => setSearchTerm('')}
          />
          {categories.length > 0 ? (
            categories.map((cat) => (
              <section key={cat} className="faq-group">
                <h4 className="faq-category">{cat}</h4>
                <Accordion>
                  {grouped[cat].map((f) => (
                    <AccordionItem key={f.id} title={f.question}>
                      <p className="faq-answer">{f.answer}</p>
                    </AccordionItem>
                  ))}
                </Accordion>
              </section>
            ))
          ) : (
            <div className="empty-state">
              <Help size={48} />
              <h4>No matching questions</h4>
              <p>Try a different search term or send us a message</p>
              <Button kind="tertiary" onClick={() => setSearchTerm('')}>Clear search</Button>
            </div>
          )}
        </Tile>
      </Column>

      <Column lg={7} md={8} sm={4}>
        <Tile className="data-tile">
          <div className="tile-header">
            <Heading className="tile-title">Contact us</Heading>
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            {sent && (
              <InlineNotification
                kind="success"
                lowContrast
                title="Message sent"
                subtitle="Thanks for reaching out. We will reply soon."
                onCloseButtonClick={() => setSent(false)}
              />
            )}
            <TextInput id="contact-name" labelText="Name" value={form.name} onChange={handleChange('name')} required />
            <TextInput id="contact-email" type="email" labelText="Email" value={form.email} onChange={handleChange('email')} required />
            <TextArea id="contact-message" labelText="How can we help?" rows={5} value={form.message} onChange={handleChange('message')} required />
            <div>
              <Button type="submit" kind="primary">Send message</Button>
            </div>
          </form>
        </Tile>
      </Column>
    </Grid>
  );
}
