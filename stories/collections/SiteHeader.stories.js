import formatSource from '../../.storybook/formatSource.js';
import SiteHeader from './SiteHeader.js';
import { defaultNavigationItems } from '../components/NavigationPrimary.js';

// Add styles to document head
const addHeaderStyles = () => {
  if (!document.getElementById('header-styles')) {
    const style = document.createElement('style');
    style.id = 'header-styles';
    style.textContent = `
      :root {
        --logo-text:light-dark(#0c2340,white);
      }
      .wrapper {
        min-height: revert;
        grid-template-rows: auto;
      }
      .site-header {
        grid-row: 1/-1;
      }
    `;
    document.head.appendChild(style);
  }
};

export default {
  title: 'Collections/Site Header',
  component: SiteHeader,
  tags: ['!autodocs', 'stable'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      source: {
        // This will be the code shown in the docs
        transform: (code) => {
          // Remove the wrapper div from the code view
          return formatSource(code.replace(/<section class="wrapper">(.*?)<\/section>/gs, '$1'));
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
      return `<section class="wrapper">
${result}
</section>`;
    }
  ],
  argTypes: {
    // Nav footer props
    navHeaderLinks: {
      name: 'Navigation Header Links',
      control: {
        type: 'array',
        of: {
          type: 'object',
          properties: {
            label: {
              name: 'Label',
              type: 'string'
            },
            url: {
              name: 'URL',
              type: 'string'
            }
          }
        }
      },
      description: 'Links for main header navigation (defaults to NavigationPrimary defaults if not provided)',
    },

    // Site organization props
    siteName: {
      name: 'Site Name',
      control: 'text',
      description: 'Name of the site',
    },
    siteTagline: {
      name: 'Site Tagline',
      control: 'text',
      description: 'Tagline of the site',
    },
    showNavigation: {
      name: 'Show Navigation',
      control: 'boolean',
      description: 'Whether to show the navigation',
      defaultValue: true
    },
    showNavButton: {
      name: 'Show Navigation Button',
      control: 'boolean',
      description: 'Whether to show the navigation button',
      defaultValue: true
    },
    markRight: {
      name: 'Mark on Right',
      control: 'boolean',
      description: 'Whether to align the mark to the right',
      defaultValue: true
    }
  },
  args: {
    // Default values for the component
    siteName: 'Department of Example',
    siteTagline: '',
    showNavButton: false,
    markRight: false,
  }
};

const Template = (args) => {
  return SiteHeader(args);
};

export const Default = Template.bind({});
Default.args = {
  showNavigation: true,
  navHeaderLinks: defaultNavigationItems
};

export const WithTagline = Template.bind({});
WithTagline.args = {
  siteTagline: 'Site Tagline',
  showNavigation: true
};

export const WithNavigationButton = Template.bind({});
WithNavigationButton.args = {
  showNavigation: true,
  showNavButton: true,
  navHeaderLinks:
    [{ label: 'Academics', url: '#' },
  { label: 'Admissions', url: '#' },
  { label: 'Research', url: '#' },
  { label: 'Global', url: '#' },
  { label: 'Faith', url: '#' },
  { label: 'Community', url: '#' }],
};

export const MarkOnRight = Template.bind({});
MarkOnRight.args = {
  siteTagline: 'Site Tagline',
  showNavigation: true,
  markRight: true
};

export const WithLogo = Template.bind({});
WithLogo.args = {
  siteName: '<svg width="200" height="75" aria-hidden="true"><use xlink:href="#logo-globalhealth"></use></svg><span class="visually-hidden">Eck Institute For Global Health</span>',
  siteTagline: '',
  showNavigation: true,
  markRight: true,
  navHeaderLinks:
    [{ label: 'About', url: '#' },
  { label: 'Education', url: '#' },
  { label: 'Research', url: '#' },
  { label: 'Impact', url: '#' },
  { label: 'News & Events', url: '#' }],
};

export const InlineNavigation = Template.bind({});
InlineNavigation.args = {
  showNavigation: true,
  groupModifier: 'header-group--inline-xl',
  navHeaderLinks:
    [{ label: 'Academics', url: '#' },
  { label: 'Admissions', url: '#' },
  { label: 'Research', url: '#' },
  { label: 'Global', url: '#' },
  { label: 'Faith', url: '#' },
  { label: 'Community', url: '#' }],
};

export const CompactNavigation = Template.bind({});
CompactNavigation.args = {
  showNavigation: true,
  groupModifier: 'header-group--inline-xl header-group--compact',
  navHeaderLinks:
    [{ label: 'Academics', url: '#' },
  { label: 'Admissions', url: '#' },
  { label: 'Research', url: '#' },
  { label: 'Global', url: '#' },
  { label: 'Faith', url: '#' },
  { label: 'Community', url: '#' }],
};

export const WithoutGlobalMenuIcon = Template.bind({});
WithoutGlobalMenuIcon.args = {
  showGlobalMenu: false
};

export const WithoutNavigation = Template.bind({});
WithoutNavigation.args = {
  showNavigation: false
};