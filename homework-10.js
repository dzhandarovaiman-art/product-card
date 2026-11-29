import { products } from './products.js';

const productDescriptions = products.reduce((acc, product) => {
  acc.push({ [product.title]: product.description });
  return acc;
}, []);

console.log(productDescriptions);

const catalogList = document.querySelector('.catalog__list');
const productTemplate = document.querySelector('#product-template');

function renderProducts(productsArray) {
  productsArray.forEach((product) => {
    const productClone = productTemplate.content.cloneNode(true);

    const image = productClone.querySelector('.product-card__image');
    image.src = product.image;
    image.alt = product.title;

    productClone.querySelector('.product-card__skin-type').textContent = product.skinType || product.category;
    productClone.querySelector('.product-card__title').textContent = product.title;
    productClone.querySelector('.product-card__description').textContent = product.description;

    const compoundList = productClone.querySelector('.product-card__compound-list');
    product.compound.forEach((item) => {
      const li = document.createElement('li');
      li.classList.add('product-card__compound-item');
      li.textContent = item;
      compoundList.append(li);
    });

    const formattedPrice = product.price.toLocaleString('ru-RU');
    productClone.querySelector('.product-card__price-value').textContent = `${formattedPrice} ₽`;

    catalogList.append(productClone);
  });
}

function getCardsCount() {
  const userInput = prompt('Сколько карточек отобразить? От 1 до 5');
  const count = Number(userInput);

  if (!Number.isInteger(count) || count < 1 || count > 5) {
    alert('Ошибка! Введите целое число от 1 до 5. Будут показаны все карточки.');
    return products.length;
  }

  return count;
}

const cardsToShow = getCardsCount();
const slicedProducts = products.slice(0, cardsToShow);

renderProducts(slicedProducts);
