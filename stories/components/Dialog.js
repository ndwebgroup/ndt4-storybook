/**
 * Dialog component
 * @param {Object} args - Component properties
 * @param {string} args.title - The title of the dialog
 * @param {string} args.content - The content of the dialog
 * @param {string} args.closeButtonText - Text for the close button title attribute
 * @returns {string} - HTML markup for the dialog
 */
export default function Dialog(args) {
  const {
    title = '',
    content = '',
    closeButtonText = 'Close',
    footer = '',
    media = '',
    dialogModifier = '',
    contentModifier = ''
  } = args;

  // Image, video and person dialogs have no heading to take a name from
  const label = title || {
    'dialog--image': 'Image',
    'dialog--video': 'Video',
    'dialog--person': 'Profile'
  }[dialogModifier];

  return `<dialog class="dialog${dialogModifier ? ` ${dialogModifier}` : ''}"${label ? ` aria-label="${label}"` : ''}>
        <div class="dialog-header">
          <form method="dialog" class="dialog-close">
            <button type="submit" title="${closeButtonText}" aria-label="${closeButtonText}">×</button>
          </form>
          ${title ? `<p class="dialog-heading h4">${title}</p>` : ''}
        </div>
        <div class="dialog-content${contentModifier ? ` ${contentModifier}` : ''}">
          ${media}
          ${content ? `<div>${content}</div>` : ''}
        </div>
        ${footer ? `<div class="dialog-footer">${footer}</div>` : ''}
      </dialog>`;
}