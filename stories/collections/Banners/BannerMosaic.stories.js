import formatSource from '../../../.storybook/formatSource.js';
import BannerMosaic from './BannerMosaic';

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
  title: 'Collections/Banner/Banner (Mosaic)',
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
    bannerWidth: {
      name: 'Banner Width',
      control: { type: 'select' },
      options: ['default', 'sm', 'md', 'lg', 'xl', 'screen'],
    },
    order: {
      name: 'Order',
      control: { type: 'select' },
      options: ['default', 'reversed'],
      description: 'The order of the content in the banner'
    },
    imageCount: {
      name: 'Image Count',
      control: { type: 'range', min: 1, max: 4, step: 1 },
      description: 'The number of images to display in the banner'
    },
    backgroundColor: {
      name: 'Background Color',
      control: { type: 'select' },
      options: ['none', 'brand-blue', 'brand-blue-dark', 'brand-blue-light', 'sky-blue-light', 'dark', 'light'],
      description: 'The background color of the banner'
    },
    backgroundWidth: {
      name: 'Background Width',
      control: { type: 'select' },
      options: ['default', 'full-width'],
      description: 'The background width of the banner'
    },
    buttons: { name: 'Single Button', control: 'object' },
    buttonList: { name: 'Button List', control: 'object' },
  },
  args: {
    // Default args for all stories
    label:'',
    headingTag:'h2',
    title:'Banner Title',
    titleSize:'default',
    imageCount:'2',
    bannerWidth:'default',
    order:'default',
    summary:'Quis platea neque nisi a parturient mi suspendisse fusce nisl vestibulum montes dui fames curabitur ridiculus a a id himenaeos vehicula nisi.',
    backgroundColor:'none',
    backgroundWidth:'default',
  },
};

const exampleButtons = [
  { label:'Button One', type:'primary', cta:true, more:true, },
  { label:'Button Two', type:'primary', cta:false, more:false, },
];

// Two Images
export const Default = (args) => {
  const mergedArgs = { ...args };
  return BannerMosaic(mergedArgs);
};
Default.storyName = 'Two Images';
Default.args = {
  imageCount:2,
};

// Two Images Reversed
export const ReversedTwo = (args) => {
  const mergedArgs = { ...args };
  return BannerMosaic(mergedArgs);
};
ReversedTwo.storyName = 'Two Images Reversed';
ReversedTwo.args = {
  order:'reversed',
  imageCount:2,
};

// Three Images
export const DefaultThree = (args) => {
  const mergedArgs = { ...args };
  return BannerMosaic(mergedArgs);
};
DefaultThree.storyName = 'Three Images';
DefaultThree.args = {
  imageCount:3,
};

// Three Images Reversed
export const ReversedThree = (args) => {
  const mergedArgs = { ...args };
  return BannerMosaic(mergedArgs);
};
ReversedThree.storyName = 'Three Images Reversed';
ReversedThree.args = {
  order:'reversed',
  imageCount:3,
};

// Four Images
export const DefaultFour = (args) => {
  const mergedArgs = { ...args };
  return BannerMosaic(mergedArgs);
};
DefaultFour.storyName = 'Four Images';
DefaultFour.args = {
  imageCount:4,
};

// Four Images Reversed
export const ReversedFour = (args) => {
  const mergedArgs = { ...args };
  return BannerMosaic(mergedArgs);
};
ReversedFour.storyName = 'Four Images Reversed';
ReversedFour.args = {
  order:'reversed',
  imageCount:4,
};