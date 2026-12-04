import formatSource from '../../../.storybook/formatSource.js';
import BannerGallery from './BannerGallery';

// Add styles to document head
const addHeaderStyles = () => {
  if (!document.getElementById('header-styles')) {
    const style = document.createElement('style');
    style.id = 'header-styles';
    style.textContent = `
      .wrapper {
        min-height: revert;
        grid-template-rows: auto;
      }
      .page-secondary {
        margin-block:0;
      }
      .section {
        margin-block:clamp(2rem, 3.5vw, 5rem); 
      }
    `;
    document.head.appendChild(style);
  }
};

export default {
  title: 'Collections/Banner/Banner (Gallery)',
  tags: ['!autodocs', 'stable'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      source: {
        // This will be the code shown in the docs
        transform: (code) => {
          // Remove the wrapper div from the code view
          return formatSource(code.replace(/^\s*<div class="wrapper"><div class="page-secondary full-width">([\s\S]*)<\/div><\/div>\s*$/, '$1'));
        }
      }
    }
  },
  decorators: [
    (Story) => {
      // Add styles to document head
      addHeaderStyles();
      // This will only affect the preview
      const result = Story();
      return `<div class="wrapper"><div class="page-secondary full-width">${result}</div></div>`;
    }
  ],
  argTypes: {
    label: { name:'Label' },
    title: { name:'Title' },
    titleSize: {
      name:'Title Size',
      control: { type: 'select' },
      options: ['xs', 'sm', 'default', 'lg', 'xl', 'display'],
    },
    summary: { name:'Summary' },
    headingTag: {
      name:'Heading Tag',
      control: { type: 'select' },
      options: ['h2', 'h3', 'h4'],
      description: 'The heading tag to use for the title'
    },
    variant: {
      name: 'Gallery Variant',
      control: { type: 'select' },
      options: ['default', 'tiled', 'carousel'],
    },
    bannerWidth: {
      name: 'Banner Width',
      control: { type: 'select' },
      options: ['default', 'sm', 'md', 'lg', 'xl', 'screen'],
    },
    backgroundColor: {
      name: 'Background Color',
      control: { type: 'select' },
      options: ['none', 'brand-blue', 'brand-blue-dark', 'sky-blue-light', 'warm-white'],
      description: 'The background color of the banner'
    },
    backgroundWidth: {
      name: 'Background Width',
      control: { type: 'select' },
      options: ['default', 'full-width'],
      description: 'The background width of the banner'
    },
    images: {
      name: 'Gallery Images',
      description: 'Number of images to display in the gallery',
      control: { type: 'number', min:1, max:22, step: 1 },
    }
  },
  args: {
    // Default args for all stories
    label:'',
    headingTag:'h2',
    title:'Banner Title',
    titleSize:'default',
    summary:'Risus parturient ullamcorper luctus tempor nisl lacus nec sociis cras a vestibulum cras parturient sociosqu augue senectus parturient laoreet euismod.',
    bannerWidth:'default',
    backgroundColor:'none',
    backgroundWidth:'default',
    variant:'default',
    images:12
  },
};

// Default
export const Default = (args) => {
  const mergedArgs = { ...args };
  return BannerGallery(mergedArgs);
};
Default.storyName = 'Default';

// Gallery Tiled
export const GalleryTiled = (args) => {
  const mergedArgs = { ...args, variant: 'tiled', images:7 };
  return BannerGallery(mergedArgs);
};
GalleryTiled.storyName = 'Tiled';

// Gallery Carousel
export const GalleryCarousel = (args) => {
  const mergedArgs = { ...args, variant: 'carousel', images:5 };
  return BannerGallery(mergedArgs);
};
GalleryCarousel.storyName = 'Carousel';