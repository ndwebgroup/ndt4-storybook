/**
 * Accordion Group component
 * A list of accordions paired with an aside image for each item. Opening an
 * accordion reveals its matching image.
 * @param {Object} props - Component properties
 * @param {string} [props.name='accordion-group'] - Shared `name` attribute so only one accordion is open at a time
 * @param {string} [props.headingTag='h3'] - Heading tag used inside each summary
 * @param {number} [props.openIndex=0] - Index of the accordion open by default (-1 for none)
 * @param {('default'|'stretch')} [props.imageSize='default'] - Size of the images (default or stretch)
 * @param {Array<{summary: string, detail: string, linkText?: string, linkUrl?: string, imageSrc: string, imageAlt: string}>} props.items - Accordion items
 * @returns {HTMLElement} - The accordion group element
 */
export default function AccordionGroup(props) {
  const { name = 'accordion-group', headingTag = 'h3', openIndex = 0, imageSize = 'default', items = [] } = props;

  // When nothing is open, show the first image
  const visibleIndex = openIndex >= 0 && openIndex < items.length ? openIndex : 0;

  const container = document.createElement('div');
  container.className = 'grid grid-ml-2 align-start details-group';

  if (imageSize === 'stretch') {
    container.classList.add('details-group--stretch');
  }

  container.innerHTML = `
  <div class="order-ml-2 details-group--aside-list">
    ${items.map((item, index) => `<figure class="details-group--aside"${index === visibleIndex ? '' : ' hidden'}>
      <img src="${item.imageSrc}" alt="${item.imageAlt}" width="1200" height="675" loading="lazy">
    </figure>`).join('\n    ')}
  </div>
  <div class="accordion-list">
    ${items.map((item, index) => `<details class="accordion" name="${name}"${index === openIndex ? ' open' : ''}>
      <summary><${headingTag} class="mb-0 h4">${item.summary}</${headingTag}></summary>
      <p class="indent">${item.detail}</p>
      ${item.linkText && item.linkUrl ? `<p><a class="btn" href="${item.linkUrl}">${item.linkText}</a></p>` : ''}
    </details>`).join('\n    ')}
  </div>
`;

  // Details Group behavior: show the aside matching the clicked accordion
  const details = container.querySelectorAll('details');
  const asides = container.querySelectorAll('.details-group--aside');
  details.forEach((detail) => {
    detail.addEventListener('click', () => {
      const detailsIndex = Array.from(detail.parentNode.children).indexOf(detail);
      asides.forEach((aside, index) => {
        aside.hidden = index !== detailsIndex;
      });
    });
  });

  return container;
}
