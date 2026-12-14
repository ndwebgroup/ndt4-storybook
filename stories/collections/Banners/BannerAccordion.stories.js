import formatSource from '../../../.storybook/formatSource.js';
import BannerAccordion from './BannerAccordion';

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

// The banner is rendered as an HTML string, so the Accordion Group's own listeners
// are lost. Delegate clicks to show the aside matching the clicked accordion.
if (!window.__bannerAccordionListener) {
  window.__bannerAccordionListener = true;
  document.addEventListener('click', (event) => {
    const detail = event.target.closest('.details-group details');
    if (!detail) return;
    const group = detail.closest('.details-group');
    const detailsIndex = Array.from(detail.parentNode.children).indexOf(detail);
    group.querySelectorAll('.details-group--aside').forEach((aside, index) => {
      aside.hidden = index !== detailsIndex;
    });
  });
}

export default {
  title: 'Collections/Banner/Banner (Accordion)',
  tags: ['!autodocs', 'stable'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      source: {
        // This will be the code shown in the docs
        transform: (code) => {
          // Remove the wrapper div from the code view
          // Anchored + greedy so only the outer wrapper's closing tags are stripped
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
    headingTag: {
      name:'Heading Tag',
      control: { type: 'select' },
      options: ['h2', 'h3', 'h4'],
      description: 'The heading tag to use for the title'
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
    imageSize: {
      name: 'Image Size',
      description: 'Size of the images. "default" shows the images at their natural size, "stretch" stretches them to fill the available space.',
      control: { type: 'select' },
      options: ['default', 'stretch'],
    },
    accordions: { name: 'Accordions', description: 'Accordion Group items: summary, detail, optional linkText/linkUrl, and optional imageSrc/imageAlt (placeholders are used when omitted).', control: 'object' },
  },
  args: {
    // Default args for all stories
    label:'',
    headingTag:'h2',
    title:'Banner Title',
    titleSize:'default',
    imageSize:'default',
    summary:'Risus parturient ullamcorper luctus tempor nisl lacus nec sociis cras a vestibulum cras parturient sociosqu augue senectus parturient laoreet euismod.',
    bannerWidth:'default',
    backgroundColor:'none',
    backgroundWidth:'default',
  },
};

const exampleItems = [
  { summary:'Summary One', detail:'Litora volutpat a ad fermentum scelerisque parturient egestas vestibulum a malesuada ut turpis vestibulum ullamcorper vehicula torquent viverra.', linkText:'Call to action one', linkUrl:'#' },
  { summary:'Summary Two', detail:'Risus parturient ullamcorper luctus tempor nisl lacus nec sociis cras a vestibulum cras parturient sociosqu augue senectus parturient laoreet euismod.', linkText:'Call to action two', linkUrl:'#' },
  { summary:'Summary Three', detail:'Cursus egestas habitant vel parturient a facilisis nam nunc condimentum a vestibulum ultricies mus sociis a scelerisque vitae parturient.', linkText:'Call to action three', linkUrl:'#' },
];

// Default
export const Default = (args) => {
  const mergedArgs = { ...args };
  return BannerAccordion(mergedArgs);
};
Default.storyName = 'Default';
Default.args = {
  accordions: exampleItems,
};

// With Background
export const WithBackground = (args) => {
  const mergedArgs = { ...args };
  return BannerAccordion(mergedArgs);
};
WithBackground.storyName = 'With Background';
WithBackground.args = {
  backgroundColor: 'brand-blue',
  backgroundWidth: 'full-width',
  accordions: exampleItems,
};