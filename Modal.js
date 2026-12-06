export class Modal {
  constructor(modalId) {
    this.modal = document.getElementById(modalId);
    this.closeBtn = this.modal.querySelector('.modal__close');
    this.initCloseListener();
  }

  open() {
    this.modal.classList.add('modal--open');
  }

  close() {
    this.modal.classList.remove('modal--open');
  }

  isOpen() {
    return this.modal.classList.contains('modal--open');
  }

  initCloseListener() {
    if (this.closeBtn) {
      this.closeBtn.addEventListener('click', () => {
        this.close();
      });
    }
  }
}