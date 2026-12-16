export class Modal {
  constructor(modalId) {
    this.modal = document.getElementById(modalId);
    this.overlay = document.querySelector('#overlay');

    // Сохраняем одну и ту же ссылку на функцию закрытия для addEventListener и removeEventListener
    this.handleClose = this.close.bind(this);

    this.#initCloseButton();
  }

  open() {
    this.modal.classList.add('modal-showed');
    this.overlay.classList.add('overlay-showed');

    // Вешаем слушатель на общий оверлей только в момент открытия окна
    this.overlay.addEventListener('click', this.handleClose);
  }

  close() {
    this.modal.classList.remove('modal-showed');
    this.overlay.classList.remove('overlay-showed');

    // Снимаем ровно ту же функцию при закрытии, чтобы не было утечек памяти и дублей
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