/**
 * Card component
 * @param {Object} props - Component properties
 * @param {string} props.title - The title of the card
 * @param {string} props.label - The label of the card
 * @param {boolean} props.showImage - Whether to show the card image
 * @param {string} props.summary - The summary of the card
 * @param {string} props.link - The link of the card
 * @param {('default'|'horizontal'|'stacked' | 'compact')} [props.layout='default'] - The layout of the card
 * @returns {HTMLElement} - The card element
 */
export default function Card(props) {
  const {
    title,
    label,
    showImage = true,
    imageUrl,
    summary,
    link,
    wrapperTag = 'div',
    headingTag = 'h2',
    layout = 'default',
    modifier = '',
    backgroundColor,
  } = props;

  const container = document.createElement(wrapperTag);
  container.className = 'card-container';
  const classes = ['card',`${layout === 'default' ? '' : ` card--${layout}`}`];

  if (modifier) {
    classes.push(` ${modifier}`);
  }

  if (backgroundColor && backgroundColor !== 'none') {
    classes.push(` bg--${backgroundColor}`);
  }

  container.innerHTML = `
  <div class="${ classes.join('') }">
    <div class="card-body">${label ? `\n      <p class="card-label">${label}</p>` : ''}
      <${headingTag} class="card-title">${link ? `<a class="card-link" href="${link}">${title}</a>` : `${title}`}</${headingTag}>
      ${summary ? `<p class="card-summary">${summary}</p>` : ''}
    </div>
  </div>
`;

const cardElement = container.querySelector('.card');

if (showImage) {
  cardElement.insertAdjacentHTML('afterbegin', `\n    ${imageUrl ? `<figure class="card-image"><img src="${imageUrl}" width="600" height="400" alt=""></figure>` : '<figure class="card-image"><img src="/images/placeholder-campus-1-600x400.jpg" width="600" height="400" alt=""></figure>'}`);
}

  return container;
}