import AccordionGroup from './AccordionGroup';

export default {
  title: 'Collections/Accordion Group',
  tags: ['modified'],
  parameters: {
    docs: {
      description: {
        component: 'An Accordion Group pairs a list of accordions with an image for each item. Opening an accordion swaps in its matching image. On small screens only the accordions are shown; the images appear at 960px and up.'
      }
    }
  },
  argTypes: {
    name: { name: 'Group Name', description: 'Shared `name` attribute on each `<details>` so only one accordion can be open at a time.', control: 'text' },
    headingTag: { name: 'Heading Tag', control: { type: 'select' }, options: ['h2', 'h3', 'h4'] },
    openIndex: { name: 'Open Index', description: 'Index of the accordion open by default. Use -1 for none.', control: { type: 'number', min: -1, step: 1 } },
    items: {
      name: 'Items',
      description: 'Array of items. Each item has a summary, detail, optional linkText and linkUrl, imageSrc and imageAlt.',
      control: 'object'
    },
    imageSize: {
      name: 'Image Size',
      description: 'Size of the images. "default" shows the images at their natural size, "stretch" stretches them to fill the available space.',
      control: { type: 'select' },
      options: ['default', 'stretch'],
    }
  },
  args: {
    name: 'accordion-group',
    headingTag: 'h3',
    openIndex: 0,
    imageSize: 'default',
  },
};

const exampleItems = [
  {
    summary: 'Summary One',
    detail: 'Litora volutpat a ad fermentum scelerisque parturient egestas vestibulum a malesuada ut turpis vestibulum ullamcorper vehicula torquent viverra.',
    linkText: 'Call to action one',
    linkUrl: '#',
    imageSrc: '/images/placeholder-campus-1-1200x675.jpg',
    imageAlt: 'Placeholder campus image one',
  },
  {
    summary: 'Summary Two',
    detail: 'Risus parturient ullamcorper luctus tempor nisl lacus nec sociis cras a vestibulum cras parturient sociosqu augue senectus parturient laoreet euismod.',
    linkText: 'Call to action two',
    linkUrl: '#',
    imageSrc: '/images/placeholder-campus-2-1200x675.jpg',
    imageAlt: 'Placeholder campus image two',
  },
  {
    summary: 'Summary Three',
    detail: 'Cursus egestas habitant vel parturient a facilisis nam nunc condimentum a vestibulum ultricies mus sociis a scelerisque vitae parturient.',
    linkText: 'Call to action three',
    linkUrl: '#',
    imageSrc: '/images/placeholder-campus-3-1200x675.jpg',
    imageAlt: 'Placeholder campus image three',
  },
];

export const Default = (args) => AccordionGroup({ ...args });
Default.storyName = 'Default Accordion Group';
Default.args = {
  items: exampleItems,
};

export const WithoutLinks = (args) => AccordionGroup({ ...args });
WithoutLinks.storyName = 'Without Links';
WithoutLinks.args = {
  items: exampleItems.map(({ linkText, linkUrl, ...item }) => item),
};

export const StretchImages = (args) => AccordionGroup({ ...args });
StretchImages.storyName = 'Stretch Images';
StretchImages.args = {
  items: exampleItems,
  imageSize: 'stretch',
};