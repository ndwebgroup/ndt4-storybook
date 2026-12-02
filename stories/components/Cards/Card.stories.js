import Card from './Card.js';

export default {
  title: 'Components/Cards/Card (Default)',
  tags: ['stable'],
  parameters: {
    docs: {
      description: {
        component: 'Cards are a flexible content container that can include images, text, and links. They are used to group related information in a visually appealing way. Cards can be displayed in various layouts such as default, horizontal, stacked, and compact.'
      }
    },
  },
  argTypes: {
    layout: { name:'Card Layout', control: 'select', options: ['default','horizontal','stacked', 'compact']},
    link: { name:'Card Link',},
    label: { name:'Card Label',},
    summary: { name:'Card Summary',},
    showImage: { name:'Card Image',},
    headingTag: { name:'Heading Tag', control: { type: 'select' }, options: ['h2', 'h3', 'h4', 'p'], description: 'The heading tag to use for the title'},
    title: { name:'Card Title',},
    backgroundColor: { name: 'Background Color', control: 'select', options: ['none', 'sky-blue-light', 'gray-extra-extra-light', 'warm-white', 'brand-blue', 'light', 'dark'] },
  },
  args: {
    layout:'default',
    showImage: true,
    label: '',
    headingTag: 'h2',
    title: 'Card Title',
    summary: 'Hendrerit in quis venenatis aliquet venenatis scelerisque in ipsum parturient congue vulputate convallis ultricies at.',
    link: '#',
    backgroundColor: 'none',
  }
};

export const Primary = (args) => {
  return Card(args);
};
Primary.args = {
};

export const ExternalLink = (args) => {
  return Card(args);
};
ExternalLink.args = {
  link:'https://www.nd.edu/',
};

export const NoLink = (args) => {
  return Card(args);
};
NoLink.args = {
  link:'',
};

export const NoImage = (args) => {
  return Card(args);
};
NoImage.args = {
  showImage: false,
};

export const ImageRight = {
  render: (args) => Card(args),
};
ImageRight.args = {
  modifier: 'card--image-right',
};

export const ImageSmall = {
  render: (args) => Card(args),
};
ImageSmall.args = {
  modifier: 'card--image-sm',
};

export const Horizontal = (args) => {
  return Card(args);
};
Horizontal.args = {
  layout:'horizontal'
};

export const Stacked = (args) => {
  return Card(args);
};
Stacked.args = {
  layout:'stacked'
};

export const VerticalImage = (args) => {
  return Card(args);
}
VerticalImage.args = {
  imageUrl: '/images/placeholder-people-1-800x1400.jpg',
  layout:'stacked',
};

export const BackgroundColor = (args) => {
  return Card(args);
};
BackgroundColor.args = {
  backgroundColor: 'sky-blue-light',
};

export const AllOptions = (args) => {
  return Card(args);
};
AllOptions.args = {
  layout:'horizontal',
  showImage: true,
  label: 'Card Label',
  headingTag: 'h3',
  title: 'Card Title',
  summary: 'Hendrerit in quis venenatis aliquet venenatis scelerisque in ipsum parturient congue vulputate convallis ultricies at.',
  link: '#',
  backgroundColor: 'sky-blue-light'
};