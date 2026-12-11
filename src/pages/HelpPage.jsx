import { useMemo, useState } from 'react';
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
  Link,
} from '@carbon/react';
import { Help, Phone, Email, Time } from '@carbon/icons-react';
import PortalPageHeader from '../components/portal/PortalPageHeader';
import { helpFaqs, helpTopics, helpContacts } from '../data/helpData';
import { matchesSearch } from '../utils/tableQuery';
import './HelpPage.scss';

const CONTACT_ICONS = {
  phone: Phone,
  email: Email,
  hours: Time,
};

export default function HelpPage() {
  const [query, setQuery] = useState('');
  const [topic, setTopic] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const grouped = useMemo(() => {
    const matches = helpFaqs.filter((faq) =>
      matchesSearch(faq, query, ['question', 'answer', 'category'])
    );
    const groups = new Map();
    matches.forEach((faq) => {
      if (!groups.has(faq.category)) groups.set(faq.category, []);
      groups.get(faq.category).push(faq);
    });
    return groups;
  }, [query]);

  const matchCount = [...grouped.values()].reduce((sum, items) => sum + items.length, 0);

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
    setTopic('');
    setEmail('');
    setMessage('');
  };

  return (
    <Grid fullWidth className="help-page">
      <PortalPageHeader
        icon={Help}
        title="Help Center"
        subtitle="Find answers to common questions or get in touch with our team."
      />

      <Column lg={16} md={8} sm={4}>
        <Search
          size="lg"
          labelText="Search FAQs"
          placeholder="Search frequently asked questions"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onClear={() => setQuery('')}
          className="help-search"
        />
        <p className="cds--visually-hidden" role="status">
          {query.trim()
            ? matchCount === 0
              ? 'No questions match your search.'
              : `${matchCount} matching questions`
            : ''}
        </p>

        <section className="faq-section" aria-label="Frequently asked questions">
          {matchCount === 0 ? (
            <p className="no-results">No questions match your search.</p>
          ) : (
            [...grouped.entries()].map(([category, faqs]) => (
              <div key={category} className="faq-category">
                <h2 className="category-heading">{category}</h2>
                <Accordion>
                  {faqs.map((faq) => (
                    <AccordionItem key={faq.id} title={faq.question}>
                      <p className="faq-answer">{faq.answer}</p>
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
                onChange={(event) => {
                  setSubmitted(false);
                  setTopic(event.target.value);
                }}
                required
              >
                <SelectItem value="" text="Select a topic" />
                {helpTopics.map((item) => (
                  <SelectItem key={item} value={item} text={item} />
                ))}
              </Select>
              <TextInput
                id="help-email"
                type="email"
                labelText="Email"
                placeholder="you@example.com"
                autoComplete="email"
                value={email}
                onChange={(event) => {
                  setSubmitted(false);
                  setEmail(event.target.value);
                }}
                required
              />
              <TextArea
                id="help-message"
                labelText="Message"
                placeholder="How can we help?"
                rows={5}
                value={message}
                onChange={(event) => {
                  setSubmitted(false);
                  setMessage(event.target.value);
                }}
                required
              />
              <Button type="submit">Send message</Button>
            </Stack>
          </Form>
        </section>

        <div className="contact-tiles">
          {helpContacts.map((contact) => {
            const Icon = CONTACT_ICONS[contact.id];
            return (
              <Tile key={contact.id} className="contact-tile">
                <Icon size={24} className="contact-icon" aria-hidden="true" />
                <p className="contact-label">{contact.label}</p>
                {contact.href ? (
                  <Link href={contact.href} className="contact-value">
                    {contact.value}
                  </Link>
                ) : (
                  <p className="contact-value">{contact.value}</p>
                )}
              </Tile>
            );
          })}
        </div>
      </Column>
    </Grid>
  );
}
