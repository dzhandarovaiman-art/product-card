import { Drink } from './Drink.js';

export class Coffee extends Drink {
  constructor(name, size, price, temperature, beanType, milkType) {
    super(name, size, price, temperature);
    this.beanType = beanType;
    this.milkType = milkType;
  }

  getInfo() {
    return `${super.getInfo()} Зерна: ${this.beanType}, молоко: ${this.milkType}.`;
  }

  serve() {
    this.setTemperature(85);
    super.serve();
  }
}