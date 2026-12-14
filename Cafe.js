export class Cafe {
  constructor(name, location) {
    this.name = name;
    this.location = location;
  }

  getInfo() {
    return `Кафе "${this.name}", расположено по адресу: ${this.location}.`;
  }

  orderDrink(drink) {
    console.log(`\n--- Новый заказ в кафе "${this.name}" ---`);
    console.log(`Заказано: ${drink.getInfo()}`);
    drink.serve();
    console.log(`--- Заказ завершен ---\n`);
  }
}