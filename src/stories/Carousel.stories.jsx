import React from 'react';
import Carousel from '../components/Carousel';

export default {
  title: 'Components/Carousel',
  component: Carousel,
  parameters: {
    docs: {
      description: {
        component:
          'A hero carousel shell. In the Builder CMS editor, drag hero sections into each slide slot. Supports configurable name and auto-advance interval.',
      },
    },
  },
  argTypes: {
    name: { control: 'text' },
    autoAdvanceInterval: {
      control: { type: 'number', min: 0, step: 1 },
      description: 'Seconds between auto-advance (0 = disabled)',
    },
  },
};

const HeroSlide = ({ title, bg }) => (
  <div
    style={{
      minHeight: 420,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: bg,
      color: '#fff',
      fontSize: '2rem',
      fontWeight: 600,
    }}
  >
    {title}
  </div>
);

export const Empty = {
  args: {
    name: 'Hero Carousel',
    autoAdvanceInterval: 5,
    slides: [],
  },
};

export const WithSlides = {
  args: {
    name: 'Featured Carousel',
    autoAdvanceInterval: 4,
    slides: [
      { content: <HeroSlide title="Slide 1 — Car Insurance" bg="#da1e28" /> },
      { content: <HeroSlide title="Slide 2 — Home Insurance" bg="#0f62fe" /> },
      { content: <HeroSlide title="Slide 3 — Get a Quote" bg="#198038" /> },
    ],
  },
};

export const AutoAdvanceDisabled = {
  args: {
    name: 'Static Carousel',
    autoAdvanceInterval: 0,
    slides: [
      { content: <HeroSlide title="Slide 1" bg="#da1e28" /> },
      { content: <HeroSlide title="Slide 2" bg="#0f62fe" /> },
    ],
  },
};
