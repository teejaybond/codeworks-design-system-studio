/** Enhance native dialogs. Returns a cleanup function for SPA unmounts. */
export function bindDialogs(root = document) {
  const onClick = (event) => {
    const trigger = event.target instanceof Element ? event.target.closest('[data-ds-open], [data-ds-close]') : null;
    if (!trigger || !root.contains(trigger)) return;
    if (trigger.hasAttribute('data-ds-open')) {
      const id = trigger.getAttribute('data-ds-open');
      const dialog = root.querySelector('#' + CSS.escape(id || ''));
      if (dialog instanceof HTMLDialogElement && !dialog.open) dialog.showModal();
    } else {
      const dialog = trigger.closest('dialog');
      if (dialog instanceof HTMLDialogElement) dialog.close();
    }
  };
  root.addEventListener('click', onClick);
  return () => root.removeEventListener('click', onClick);
}
