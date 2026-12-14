import { Drink } from './Drink.js';

export class Lemonade extends Drink {
  constructor(name, size, price, temperature, flavor, hasIce = true) {
    super(name, size, price, temperature);
    this.flavor = flavor;
    this.hasIce = hasIce;
  }

  getInfo() {
    const iceText = this.hasIce ? 'со льдом' : 'без льда';
    return `${super.getInfo()} Вкус: ${this.flavor} (${iceText}).`;
  }

  serve() {
    if (this.hasIce) {
      this.setTemperature(5);
    }
    super.serve();
  }
}