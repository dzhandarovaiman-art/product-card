export class Modal {
  constructor(modalId) {
    this.modal = document.getElementById(modalId);
    this.overlay = document.querySelector('#overlay');


    this.handleClose = this.close.bind(this);

    this.#initCloseButton();
  }

  open() {
    this.modal.classList.add('modal-showed');
    this.overlay.classList.add('overlay-showed');


    this.overlay.addEventListener('click', this.handleClose);
  }

  close() {
    this.modal.classList.remove('modal-showed');
    this.overlay.classList.remove('overlay-showed');

    this.overlay.removeEventListener('click', this.handleClose);
  }

  isOpen() {
    return this.modal.classList.contains('modal-showed');
  }

  #initCloseButton() {
    const closeButton = this.modal.querySelector('.close-button');
    if (closeButton) {
      closeButton.addEventListener('click', this.handleClose);
    }
  }
}