/**
 * Featured Card component
 * @param {Object} props - Component properties
 * @param {string} props.image - The image URL of the card
 * @param {string} props.title - The title of the card
 * @param {string} props.label - The label of the card
 * @param {string} props.link - The link of the card
 * @returns {HTMLElement} - The card element
 */
export default function FeaturedCard(props) {
  const {
    title,
    image,
    link,
    label,
    summary,
    wrapperTag = 'div',
    headingTag = 'h2',
  } = props;

  const container = document.createElement(wrapperTag);
  container.className = 'card-container';
  const classes = ['card', `card--featured`];

  container.innerHTML = `
  <div class="${ classes.join(' ') }">
    ${image ? `<figure class="card-image"><img src="${image}" width="600" height="400" alt=""></figure>` : '<figure class="card-image"><img src="/images/placeholder-campus-1-600x400.jpg" width="600" height="400" alt=""></figure>'}
    <div class="card-body">
      ${label ? `<p class="card-label"><span>${label}</span></p>` : ''}
      <${headingTag} class="card-title">${link ? `<a class="card-link" href="${link}">${title}</a>` : `${title}`}</${headingTag}>
    </div>
  </div>
`;

if (summary) {
  const cardSummary = document.createElement('p');
  const cardbody = container.querySelector('.card-body');
  cardSummary.className = 'card-summary';
  cardSummary.textContent = summary;
  cardbody.appendChild(cardSummary);
}

  return container;
}