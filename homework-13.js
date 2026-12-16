import { Cafe } from './Cafe.js';
import { Coffee } from './Coffee.js';
import { Tea } from './Tea.js';
import { Lemonade } from './Lemonade.js';

const myCafe = new Cafe('Уютный код', 'ул. Программистов, 42');
console.log(myCafe.getInfo());

const cappuccino = new Coffee('Капучино', 'M', 250, 60, 'Арабика 100%', 'овсяное');
const greenTea = new Tea('Сенча', 'L', 180, 70, 'Зеленый листовой', false);
const mojito = new Lemonade('Мохито', 'L', 300, 15, 'Мята и лайм', true);

console.log('\nМеню на сегодня:');
console.log(cappuccino.getInfo());
console.log(greenTea.getInfo());
console.log(mojito.getInfo());

myCafe.orderDrink(cappuccino);
myCafe.orderDrink(mojito);