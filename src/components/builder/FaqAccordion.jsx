import { useState } from 'react';
import { Accordion, AccordionItem } from '@carbon/react';
import './FaqAccordion.scss';

const DEFAULT_ITEMS = [
  {
    question: 'How do I file a claim?',
    answer: 'You can file a claim online or by phone at any time. Have your policy number and incident details ready.',
  },
  {
    question: 'When will my coverage start?',
    answer: 'Coverage typically begins at 12:01 AM on the effective date shown on your policy.',
  },
  {
    question: 'Can I change my plan later?',
    answer: 'Yes. You can update your coverage level at any time from your dashboard or by contacting an agent.',
  },
];

export default function FaqAccordion({
  heading = 'Frequently Asked Questions',
  items = DEFAULT_ITEMS,
  singleOpen = false,
}) {
  const itemList = Array.isArray(items) ? items : [];
  const [openIndex, setOpenIndex] = useState(null);

  // In single-open mode the open item is controlled; otherwise Carbon manages each item.
  const itemProps = (index) =>
    singleOpen
      ? {
          open: openIndex === index,
          onHeadingClick: ({ isOpen }) => setOpenIndex(isOpen ? index : null),
        }
      : {};

  return (
    <section className="builder-faq">
      {heading && <h2 className="builder-faq__heading">{heading}</h2>}
      <Accordion className="builder-faq__accordion">
        {itemList.map((item, index) => (
          <AccordionItem key={index} title={item?.question} {...itemProps(index)}>
            <p className="builder-faq__answer">{item?.answer}</p>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
