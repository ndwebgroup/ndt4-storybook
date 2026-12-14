/**
 * Banner component
 * @param {Object} props - Component properties
 * @param {('sm'|'md'|'lg'|'xl'|'screen')} props.bannerWidth - The width of the banner
 * @param {string} props.label - The label of the banner
 * @param {string} [props.headingTag='h2'] - The heading tag to use for the title
 * @param {string} props.title - The title of the banner
 * @param {('default'|'sm'|'md'|'lg'|'xl')} props.titleSize - The title size of the banner
 * @param {string} props.summary - The summary of the banner
 * @param {string} props.backgroundColor - The background color of the banner
 * @param {('default'|'full-width')} [props.backgroundWidth='default'] - The background width of the banner
 * @param {Array<{summary: string, detail: string, linkText?: string, linkUrl?: string, imageSrc?: string, imageAlt?: string}>} props.accordions - Accordion Group items
 * @returns {string} - The banner markup
 */

import AccordionGroup from '../AccordionGroup.js';
import SectionTitle from '../../components/SectionTitle.js';

export default function Banner(props) {
  const container = document.createElement('section');
  const { bannerWidth, headingTag, label, title, titleSize, summary, backgroundColor, backgroundWidth, accordions, imageSize } = props;

  container.className = `section${ bannerWidth !== 'default' ? ` col--${bannerWidth}` : '' }${ backgroundColor !== 'none' ? ` bg--${backgroundColor}` : '' }${ backgroundWidth == 'full-width' ? ' bg--full-bleed' : '' }`;

  container.innerHTML = `
  <div class="section-intro text-center col--sm">
    ${label ? '<p class="section-label"></p>' : ''}
    ${title ? `${SectionTitle({ title, size: titleSize, headingTag })}` : ''}
    ${summary ? `<p>${summary}</p>` : ''}
  </div>
`;

  if (label) {
    container.querySelector('.section-label').textContent = label;
  }

  // Accordion headings sit one level below the banner title
  const accordionHeadingTag = `h${Math.min(parseInt(headingTag?.slice(1) || '2', 10) + 1, 6)}`;

  if (accordions && accordions.length > 0) {
    container.appendChild(AccordionGroup({
      name: 'banner-accordion',
      headingTag: accordionHeadingTag,
      imageSize: imageSize,
      items: accordions.map((item, index) => ({
        ...item,
        imageSrc: item.imageSrc || `/images/placeholder-campus-${(index % 4) + 1}-1200x675.jpg`,
        imageAlt: item.imageAlt || `Placeholder campus image ${index + 1}`,
      })),
    }));
  }

  return container.outerHTML;
}
