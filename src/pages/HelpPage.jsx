import React, { useState, useMemo } from 'react';
import {
  Grid,
  Column,
  Tile,
  Search,
  Accordion,
  AccordionItem,
  Form,
  Stack,
  Select,
  SelectItem,
  TextInput,
  TextArea,
  Button,
  InlineNotification,
} from '@carbon/react';
import { Phone, Email, Time } from '@carbon/icons-react';
import './HelpPage.scss';

const FAQS = [
  { category: 'Claims', q: 'How do I file a claim?', a: 'Sign in to your account, choose Claims, and select File a claim. Provide the date, a description, and any photos or documents.' },
  { category: 'Claims', q: 'How long does a claim take to process?', a: 'Most straightforward claims are reviewed within 3 to 5 business days. Complex claims may take longer and an adjuster will keep you updated.' },
  { category: 'Claims', q: 'Can I track the status of my claim?', a: 'Yes. Open the Claims page in your account to see the current status, notes from your adjuster, and next steps.' },
  { category: 'Billing', q: 'How can I pay my premium?', a: 'You can pay by credit card, debit card, or bank transfer from the Billing page. Autopay is also available.' },
  { category: 'Billing', q: 'What happens if I miss a payment?', a: 'A grace period applies before coverage lapses. We will send reminders, and you can pay any time during the grace period to stay covered.' },
  { category: 'Billing', q: 'Can I change my billing date?', a: 'Yes. Contact us or update your payment schedule in Billing settings. Changes take effect at the next billing cycle.' },
  { category: 'Coverage', q: 'What does my policy cover?', a: 'Your policy documents list covered events, limits, and deductibles. You can view and download them from the Policies page.' },
  { category: 'Coverage', q: 'How do I add or remove a driver or vehicle?', a: 'Go to your policy, choose Manage coverage, and update the drivers or vehicles. Your premium is adjusted automatically.' },
  { category: 'Renewals', q: 'When will my policy renew?', a: 'Your renewal date is shown on your policy summary. We send a renewal notice at least 30 days in advance.' },
  { category: 'Renewals', q: 'Can I change my coverage at renewal?', a: 'Yes. Review your renewal offer and adjust coverage levels or deductibles before the renewal date.' },
];

const TOPICS = ['Claims', 'Billing', 'Coverage', 'Renewals', 'Other'];

const CONTACTS = [
  { icon: Phone, label: 'Phone', value: '1-800-555-0100' },
  { icon: Email, label: 'Email', value: 'support@insureco.com' },
  { icon: Time, label: 'Hours', value: 'Mon-Fri, 8am-8pm' },
];

export default function HelpPage() {
  const [query, setQuery] = useState('');
  const [topic, setTopic] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const grouped = useMemo(() => {
    const term = query.trim().toLowerCase();
    const matches = FAQS.filter(
      (f) =>
        !term ||
        f.q.toLowerCase().includes(term) ||
        f.a.toLowerCase().includes(term)
    );
    return matches.reduce((acc, f) => {
      (acc[f.category] = acc[f.category] || []).push(f);
      return acc;
    }, {});
  }, [query]);

  const categories = Object.keys(grouped);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTopic('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="help-page">
      <Grid>
        <Column sm={4} md={8} lg={16}>
          <header className="page-header">
            <h1 className="page-title">Help Center</h1>
            <p className="page-subtitle">
              Find answers to common questions or get in touch with our team.
            </p>
          </header>

          <Search
            size="lg"
            labelText="Search FAQs"
            placeholder="Search frequently asked questions"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onClear={() => setQuery('')}
            className="help-search"
          />

          <section className="faq-section" aria-label="Frequently asked questions">
            {categories.length === 0 ? (
              <p className="no-results">No questions match your search.</p>
            ) : (
              categories.map((cat) => (
                <div key={cat} className="faq-category">
                  <h2 className="category-heading">{cat}</h2>
                  <Accordion>
                    {grouped[cat].map((f) => (
                      <AccordionItem key={f.q} title={f.q}>
                        <p className="faq-answer">{f.a}</p>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>
              ))
            )}
          </section>

          <section className="contact-section" aria-label="Contact us">
            <h2 className="section-title">Contact us</h2>
            {submitted && (
              <InlineNotification
                kind="success"
                lowContrast
                title="Message sent"
                subtitle="Thanks for reaching out. We will reply within one business day."
                onCloseButtonClick={() => setSubmitted(false)}
              />
            )}
            <Form onSubmit={handleSubmit} className="contact-form">
              <Stack gap={6}>
                <Select
                  id="help-topic"
                  labelText="Topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  required
                >
                  <SelectItem value="" text="Select a topic" />
                  {TOPICS.map((t) => (
                    <SelectItem key={t} value={t} text={t} />
                  ))}
                </Select>
                <TextInput
                  id="help-email"
                  type="email"
                  labelText="Email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <TextArea
                  id="help-message"
                  labelText="Message"
                  placeholder="How can we help?"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                />
                <Button type="submit">Send message</Button>
              </Stack>
            </Form>
          </section>

          <div className="contact-tiles">
            {CONTACTS.map(({ icon: Icon, label, value }) => (
              <Tile key={label} className="contact-tile">
                <Icon size={24} className="contact-icon" />
                <p className="contact-label">{label}</p>
                <p className="contact-value">{value}</p>
              </Tile>
            ))}
          </div>
        </Column>
      </Grid>
    </div>
  );
}
