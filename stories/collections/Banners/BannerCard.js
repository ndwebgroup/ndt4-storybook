/**
 * Banner component
 * @param {Object} props - Component properties
 * @param {('sm'|'md'|'lg'|'xl'|'screen')} props.bannerWidth - The width of the banner
 * @param {string} props.label - The label of the banner
 * @param {string} [props.headingTag='h2'] - The heading tag to use for the title
 * @param {string} props.title - The title of the banner
 * @param {number} props.cardCount - The number of cards to display
 * @param {('default'|'sm'|'md'|'lg'|'xl')} props.titleSize - The title size of the banner
 * @param {string} props.summary - The summary of the banner
 * @param {string} props.backgroundColor - The background color of the banner
 * @param {('default'|'full-width')} [props.backgroundWidth='default'] - The background width of the banner
 * @returns {HTMLElement} - The banner element
 */

import Card from '/stories/components/Cards/Card.js';

import SectionTitle from '../../components/SectionTitle.js';
export default function Banner(props) {
  const container = document.createElement('section');
  const { bannerWidth, headingTag, label, title, titleSize, summary, backgroundColor, backgroundWidth, cardCount } = props;

  container.className = `section${ bannerWidth !== 'default' ? ` col--${bannerWidth}` : '' }${ backgroundColor !== 'none' ? ` bg--${backgroundColor}` : '' }${ backgroundWidth == 'full-width' ? ' bg--full-bleed' : '' }`;

  // Create banner secondary
  container.innerHTML = ``;

  if (title || summary) container.innerHTML += `
  <div class="section-intro text-center">
    ${SectionTitle({ title, size: titleSize, headingTag })}
    ${summary ? `<p>${summary}</p>` : ''}
  </div>
`;

  // Get the banner body element
  const bannerBody = container.querySelector('.section-intro');

  // Handle label
  if (label) {
    const labelElement = document.createElement('p');
    labelElement.className = 'section-label';
    labelElement.textContent = label;
    bannerBody.prepend(labelElement);
  }

  // Handle cards
  if (cardCount && cardCount > 0) {
    const cardsContainer = document.createElement('div');
    cardsContainer.className = `flex-auto${cardCount === 1 ? ' col--sm' : ''}`;

    // Shift every line of a card's markup over so it nests cleanly in the docs code view
    const indent = (html, spaces) => html
      .split('\n')
      .map((line) => (line.trim() ? ' '.repeat(spaces) + line : line))
      .join('\n');

    const cardsHtml = Array.from({ length: cardCount }, (_, i) => Card({
      title: `Card Title ${i + 1}`,
      summary: 'This is a summary of the card content. It provides a brief overview of the information contained within the card.',
      imageUrl: '/images/placeholder-campus-1-600x400.jpg',
      imageAlt: `Placeholder Image for Card ${i + 1}`,
      backgroundColor: 'none',
    }).outerHTML);

    cardsContainer.innerHTML = `\n${cardsHtml.map((html) => indent(html, 4)).join('\n')}\n  `;
    container.appendChild(document.createTextNode('  '));
    container.appendChild(cardsContainer);
    container.appendChild(document.createTextNode('\n'));
  }

  return container.outerHTML;
}