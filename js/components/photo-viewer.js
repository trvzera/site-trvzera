export function createPhotoViewer({ isMotionDisabled, onLayoutChange = () => {} }) {
  const triggers = document.querySelectorAll('[data-setup-photo]');
  const dialog = document.getElementById('setup-photo-viewer');
  if (!triggers.length || !dialog || typeof dialog.showModal !== 'function') return null;

  const closeButton = dialog.querySelector('.photo-viewer-close');
  const title = dialog.querySelector('#setup-photo-title');
  const image = dialog.querySelector('.photo-viewer-image');
  const html = document.documentElement;
  let activeTrigger;
  let closing = false;
  let closeTimer;
  let backdropPressed = false;

  function cleanup() {
    clearTimeout(closeTimer);
    closing = false;
    backdropPressed = false;
    delete dialog.dataset.visible;
    html.classList.remove('photo-viewer-open');
    onLayoutChange();
  }

  function finishClose() {
    if (!closing) return;
    dialog.close();
    cleanup();
    activeTrigger?.focus({ preventScroll: true });
    activeTrigger = null;
  }

  function close(immediate = false) {
    if (!dialog.open) return;
    closing = true;
    dialog.dataset.visible = 'false';
    if (immediate || isMotionDisabled()) finishClose();
    else {
      clearTimeout(closeTimer);
      // transitionend is primary; the timer also covers interrupted transitions.
      closeTimer = setTimeout(finishClose, 260);
    }
  }

  for (const trigger of triggers) {
    trigger.setAttribute('aria-haspopup', 'dialog');
    trigger.setAttribute('aria-controls', dialog.id);
    trigger.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      title.textContent = trigger.dataset.setupPhoto;
      image.alt = trigger.querySelector('img').alt;
      image.src = trigger.href;
      try {
        dialog.showModal();
      } catch { return; } // Preserve the direct image link if the modal is unavailable.
      event.preventDefault();
      activeTrigger = trigger;
      closeButton.focus({ preventScroll: true });
      html.classList.add('photo-viewer-open');
      // Flush the initial opacity so CSS can animate into the open state.
      dialog.getBoundingClientRect();
      dialog.dataset.visible = 'true';
      onLayoutChange();
    });
  }
  closeButton.addEventListener('click', () => close());
  dialog.addEventListener('cancel', event => {
    event.preventDefault();
    close();
  });
  dialog.addEventListener('pointerdown', event => {
    backdropPressed = event.target === dialog;
  });
  dialog.addEventListener('pointercancel', () => { backdropPressed = false; });
  dialog.addEventListener('click', event => {
    if (backdropPressed && event.target === dialog) close();
    backdropPressed = false;
  });
  dialog.addEventListener('transitionend', event => {
    if (closing && event.target === dialog && event.propertyName === 'opacity') finishClose();
  });
  dialog.addEventListener('close', () => {
    if (!dialog.open) cleanup();
  });
  window.addEventListener('pagehide', () => close(true));

  return { close };
}
