import formatSource from '../../.storybook/formatSource.js';
import Tab from './Tab.js';

const tabsDecorator = (story) => {
  const tabsElement = story();

  // Create a wrapper div to hold both the tabs and the script
  const wrapper = document.createElement('section');
  wrapper.className = 'tabs-wrapper';
  // Append the tabs element to the wrapper
  wrapper.appendChild(tabsElement);

  // Create and append the script element
  const scriptElement = document.createElement('script');
  scriptElement.textContent = `
  document.addEventListener('DOMContentLoaded', function() {
    const tabSets = document.querySelectorAll('.nav-tabs');

    tabSets.forEach(wrapper => {
      const tabs = wrapper.querySelectorAll('.tab');
      const panels = wrapper.parentElement.querySelectorAll('.tab-panel');

      // Keep the look, the announced selection and the tab stop on the same tab
      const select = (selected) => {
        tabs.forEach((tab, i) => {
          tab.classList.toggle('active', i === selected);
          tab.setAttribute('aria-selected', i === selected);
          tab.tabIndex = i === selected ? 0 : -1;
          panels[i].hidden = i !== selected;
        });
      };

      tabs.forEach((tab, index) => {
        tab.addEventListener('click', (e) => {
          e.preventDefault();
          select(index);
        });

        // Only one tab is in the tab order, so arrow keys move between them
        tab.addEventListener('keydown', (e) => {
          const next = { ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: tabs.length - 1 }[e.key];
          if (next === undefined || e.altKey || e.ctrlKey || e.metaKey) return;
          e.preventDefault();
          const selected = (next + tabs.length) % tabs.length;
          select(selected);
          tabs[selected].focus();
        });
      });
    });
  });
`;
  wrapper.appendChild(document.createTextNode('\n'));
  wrapper.appendChild(scriptElement);

  return wrapper;
};

export default {
  title: 'Components/Tab',
  tags: ['stable'],
  parameters: {
    design: {
      name: "Figma Assets",
      allowFullscreen: true,
      type: "figma",
      url: "https://www.figma.com/design/oMHFAa6HK6xMGMtxPhOkLV/University-of-Notre-Dame---Web-Theme-4.0-Digital-Design-Guide?node-id=3327-23619",
    },
    docs: {
      description: {
        component: 'The Tab component is used to organize content into separate views that can be switched between by clicking on the corresponding tab.'
      },
      source: {
        // This will be the code shown in the docs
        transform: (code) => {
          // Remove the tabs-wrapper div from the code view
          return formatSource(code.replace(/<section class="tabs-wrapper">(.*?)<\/section>/gs, '$1'));
        }
      }
    }
  },
  argTypes: {
    items: {
      name: 'Tab Items',
      description: 'Array of tabs. Each item should have a title property, a content property, and an optional modifier property.',
      control: 'object',
    },
    tabVariant: { name:"Tab Variant", control:'select', options:['default','lg'] }
  },
  args: {
  // Default args for stories
  },
  decorators: [tabsDecorator],
};

// Example stats items
const exampleItems = [
  { title: 'Tab 1', content: 'Porta vestibulum ullamcorper ac hac a himenaeos dui nisl a condimentum ligula lorem litora vulputate placerat vel class id lacinia consectetur adipiscing pretium vel dictum parturient parturient varius parturient elit.', },
  { title: 'Tab 2', content: 'Atque excepturi perspiciatis fugit natus quas. Minima totam ab enim amet animi blanditiis laborum officiis porro eaque illum dicta. In consequatur at molestiae omnis. Possimus voluptatem ullam vel esse dolor molestiae tempora iure dolore eligendi perferendis culpa magni qui beatae.', },
  { title: 'Tab 3', content: 'Sunt aliquam molestiae facere non nulla et non eum omnis est rerum suscipit ad. Exercitationem hic mollitia mollitia cupiditate rerum totam dolor ex neque totam. Facere fugit explicabo eum similique et alias velit qui numquam sint laborum aliquid amet. Necessitatibus ratione in fugit. In ut quidem incidunt neque neque non asperiores perferendis explicabo aperiam. Et aut dolor qui error nihil dolorem aliquam ullam eum excepturi sapiente deleniti.', },
  { title: 'Tab 4', content: 'Et impedit ipsum quo. Tempora ex quas et qui consequatur incidunt voluptas aut. Qui alias iusto est occaecati ipsam sequi dolor qui et harum dolor.', },
];

export const Default = (args) => {
  return Tab(args);
};
Default.args = {
  tabVariant: 'default',
  items: exampleItems,
};

export const Large = (args) => {
  return Tab(args);
};
Large.args = {
  tabVariant: 'lg',
  items: exampleItems,
};
