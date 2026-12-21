import NetworkNotice from './NetworkNotice.js';

export default {
  title: 'Components/Notice (Sitewide)',
  component: NetworkNotice,
  tags: ['coming'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      story: {
        inline: true,
        iframeHeight: 320,
      },
      source: {
        excludeDecorators: true, // show only the notice markup, not the example page wrapper
      },
    },
  },
  decorators: [
    (Story) => {
      const wrapper = document.createElement('div');
      wrapper.style.minHeight = '50vh';
      wrapper.innerHTML = `
  <div style="padding:2rem;">
    <p>Example page content — the notice is fixed to the bottom of the viewport.</p>
  </div>
  `;
      const result = Story();
      wrapper.appendChild(typeof result === 'string' ? document.createRange().createContextualFragment(result) : result);
      return wrapper;
    }
  ],
  argTypes: {
    message: { name: 'Message', control: 'text', description: 'Notice text (HTML allowed)' },
    icon: { name: 'Icon', control: 'text', description: 'e.g. info, exclamation, flag' },
  },
  args: {
    message:'This is an important notice. <a href="#">See more here</a>',
    icon: 'info',
  }
};

export const Default = (args) => {
  return NetworkNotice(args);
};
Default.args = {
};