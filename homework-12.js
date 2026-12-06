
import { Modal } from './Modal.js';
import { Form } from './Form.js';

class Product {
  constructor(title, price, description) {
    this.title = title;
    this.price = price;
    this.description = description;
  }

  getSummary() {
    return `${this.title} — ${this.price} руб.`;
  }
}

class SkincareProduct extends Product {
  constructor(title, price, description, skinType) {
    super(title, price, description);
    this.skinType = skinType;
  }

  getFullDescription() {
    return `${this.getSummary()} (Подходит: ${this.skinType}). ${this.description}`;
  }
}

const mousse = new SkincareProduct(
  'Увлажняющий мусс',
  2750,
  'Глубоко увлажняют кожу лица, оставляя её мягкой и гладкой.',
  'для нормальной кожи'
);
console.log(mousse.getFullDescription());

const registerModal = new Modal('registerModal');
const registerForm = new Form('registerForm');

const openModalBtn = document.getElementById('openModalBtn');
if (openModalBtn) {
  openModalBtn.addEventListener('click', () => {
    registerModal.open();
    console.log('Модалка открыта:', registerModal.isOpen());
  });
}

if (registerForm.form) {
  registerForm.form.addEventListener('submit', (event) => {
    event.preventDefault();

    if (registerForm.isValid()) {
      const data = registerForm.getValues();
      console.log('Данные формы:', data);

      registerForm.reset();
      registerModal.close();
    } else {
      registerForm.form.reportValidity();
    }
  });
}