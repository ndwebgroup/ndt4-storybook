import * as prettier from 'prettier/standalone';
import * as htmlParser from 'prettier/plugins/html';

// Void HTML elements Prettier writes as <br />; SVG children like <use /> are left alone.
const VOID_SELF_CLOSING = /<(area|base|br|col|embed|hr|img|input|link|meta|source|track|wbr)\b([^>]*?)\s*\/>/g;

/**
 * Formats the HTML shown in the docs "Show code" panel so markup is
 * consistently indented regardless of how the template literals are written.
 * Falls back to the raw markup if Prettier can't parse it.
 * @param {string} code - The HTML source for the story
 * @returns {Promise<string>} - The formatted HTML
 */
export default function formatSource(code) {
  return prettier
    .format(code, {
      parser: 'html',
      plugins: [htmlParser],
      printWidth: 120,
    })
    // Match the NDT4 markup style: <img ...> / <br> rather than <img ... /> / <br />
    .then((formatted) => formatted.replace(VOID_SELF_CLOSING, '<$1$2>').trim())
    .catch(() => code);
}
