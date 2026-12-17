export class Modal {
  constructor(modalId, buttonId, shouldCloseOnOverlay) {
    this.modal = document.getElementById(modalId);
    this.overlay = document.querySelector('#overlay');
    this.openButton = document.getElementById(buttonId);
    this.shouldCloseOnOverlay = shouldCloseOnOverlay;

    this.handleOpen = this.open.bind(this);
    this.handleClose = this.close.bind(this);

    this.#initOpenButton();
    this.#initCloseButton();
  }

  open() {
    this.modal.classList.add('modal-showed');
    this.overlay.classList.add('overlay-showed');

    if (this.shouldCloseOnOverlay) {
      this.overlay.addEventListener('click', this.handleClose);
    }
  }

  close() {
    this.modal.classList.remove('modal-showed');
    this.overlay.classList.remove('overlay-showed');

    if (this.shouldCloseOnOverlay) {
      this.overlay.removeEventListener('click', this.handleClose);
    }
  }

  isOpen() {
    return this.modal.classList.contains('modal-showed');
  }

  #initOpenButton() {
    if (this.openButton) {
      this.openButton.addEventListener('click', this.handleOpen);
    }
  }

  #initCloseButton() {
    const closeButton = this.modal.querySelector('.close-button');
    if (closeButton) {
      closeButton.addEventListener('click', this.handleClose);
    }
  }
}
