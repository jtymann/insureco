import React, { useState, useMemo } from 'react';
import {
  Grid,
  Column,
  Tile,
  Heading,
  Search,
  Accordion,
  AccordionItem,
  TextInput,
  TextArea,
  Button,
  InlineNotification,
} from '@carbon/react';
import { Help, Phone, Email, Time } from '@carbon/icons-react';
import './HelpPage.scss';

const faqs = [
  { category: 'Policies', q: 'How do I add a new policy?', a: 'Contact us through the form on this page or call our support line and an agent will help you set up a new policy.' },
  { category: 'Policies', q: 'When does my policy renew?', a: 'Renewal dates are listed for every policy on the Policies page. We also send a renewal notice 30 days beforehand.' },
  { category: 'Claims', q: 'How do I file a claim?', a: 'Call our 24/7 claims line or contact support. Have your policy number and a short description of the incident ready.' },
  { category: 'Claims', q: 'How long does a claim take?', a: 'Simple claims are often settled within two weeks. Track every step on the Claims page.' },
  { category: 'Billing', q: 'How do I turn on autopay?', a: 'Open the Billing page and switch on the Autopay toggle. Payments will be drafted on each due date.' },
  { category: 'Billing', q: 'What if a payment fails?', a: 'We will notify you and retry in three days. You can also update your payment method by contacting support.' },
  { category: 'Account', q: 'How do I change my email address?', a: 'Go to Settings, open the Profile tab, edit your email and select Save changes.' },
  { category: 'Account', q: 'Can I switch to dark mode?', a: 'Yes. Open Settings, choose the Appearance tab and select Dark.' },
];

const contactInfo = [
  { icon: Phone, title: 'Phone', detail: '1-800-555-0199' },
  { icon: Email, title: 'Email', detail: 'support@insureco.example' },
  { icon: Time, title: 'Hours', detail: 'Mon-Fri 8am-8pm, Sat 9am-5pm' },
];

export default function HelpPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const grouped = useMemo(() => {
    const term = searchTerm.toLowerCase();
    const matches = faqs.filter((f) => !term || f.q.toLowerCase().includes(term) || f.a.toLowerCase().includes(term));
    return matches.reduce((acc, f) => {
      (acc[f.category] = acc[f.category] || []).push(f);
      return acc;
    }, {});
  }, [searchTerm]);

  const updateField = (key) => (e) => {
    setSent(false);
    setForm((f) => ({ ...f, [key]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setForm({ name: '', email: '', message: '' });
  };

  const categories = Object.keys(grouped);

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

      <Column lg={10} md={8} sm={4}>
        <Tile className="data-tile">
          <div className="tile-header">
            <Heading className="tile-title">Frequently Asked Questions</Heading>
          </div>
          <Search
            size="lg"
            placeholder="Search questions..."
            labelText="Search FAQ"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onClear={() => setSearchTerm('')}
          />
          <div style={{ marginTop: 'var(--spacing-05)' }}>
            {categories.length > 0 ? (
              categories.map((cat) => (
                <section key={cat}>
                  <h3 className="faq-category">{cat}</h3>
                  <Accordion>
                    {grouped[cat].map((f) => (
                      <AccordionItem key={f.q} title={f.q}>
                        <p>{f.a}</p>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </section>
              ))
            ) : (
              <div className="empty-state">
                <Help size={48} />
                <h4>No matching questions</h4>
                <p>Try different keywords or send us a message below</p>
              </div>
            )}
          </div>
        </Tile>
      </Column>

      <Column lg={6} md={8} sm={4}>
        {contactInfo.map(({ icon: Icon, title, detail }) => (
          <Tile key={title} className="contact-tile">
            <Icon size={24} />
            <div>
              <h4>{title}</h4>
              <p>{detail}</p>
            </div>
          </Tile>
        ))}
      </Column>

      <Column lg={16} md={8} sm={4}>
        <Tile className="data-tile">
          <div className="tile-header">
            <Heading className="tile-title">Contact Us</Heading>
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <TextInput id="contact-name" labelText="Name" required value={form.name} onChange={updateField('name')} />
            <TextInput id="contact-email" type="email" labelText="Email" required value={form.email} onChange={updateField('email')} />
            <TextArea id="contact-message" labelText="Message" required rows={4} value={form.message} onChange={updateField('message')} />
            {sent && (
              <InlineNotification
                kind="success"
                lowContrast
                title="Message sent"
                subtitle="Thanks for reaching out. We will reply within one business day."
                onCloseButtonClick={() => setSent(false)}
              />
            )}
            <div>
              <Button type="submit" kind="primary">Send message</Button>
            </div>
          </form>
        </Tile>
      </Column>
    </Grid>
  );
}
