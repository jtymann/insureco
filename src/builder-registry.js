import Carousel from './components/Carousel';

/**
 * Custom components registered with Builder CMS.
 * Pass this array as the `customComponents` prop on the <Content> component.
 *
 * To add more components: add another entry to this array and ensure the
 * component accepts `builderBlock`, `context`, and `registeredComponents` props
 * so Builder can wire up droppable sub-blocks correctly.
 */
export const BUILDER_CUSTOM_COMPONENTS = [
  {
    component: Carousel,
    name: 'Hero Carousel',
    image: 'https://cdn.builder.io/api/v1/image/assets%2FYJIGb4i01jvw0SRdL5Bt%2F3aac4d4736f14c81a6a3e51a9c6e8e8f',
    inputs: [
      {
        name: 'name',
        type: 'string',
        defaultValue: 'Hero Carousel',
        friendlyName: 'Carousel Name',
        helperText: 'A label for this carousel (not shown to end users)',
      },
      {
        name: 'autoAdvanceInterval',
        type: 'number',
        defaultValue: 5,
        friendlyName: 'Auto-Advance Interval (seconds)',
        helperText: 'Number of seconds between automatic slide transitions. Set to 0 to disable.',
      },
      {
        name: 'slides',
        type: 'list',
        friendlyName: 'Slides',
        helperText: 'Add slides and drag hero sections into each slide slot.',
        defaultValue: [
          { content: [] },
          { content: [] },
        ],
        subFields: [
          {
            name: 'content',
            type: 'uiBlocks',
            friendlyName: 'Slide Content',
            defaultValue: [],
          },
        ],
      },
    ],
  },
];
