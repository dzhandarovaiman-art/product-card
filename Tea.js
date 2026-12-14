import { Drink } from './Drink.js';

export class Tea extends Drink {
  constructor(name, size, price, temperature, teaLeafType, hasSugar = false) {
    super(name, size, price, temperature);
    this.teaLeafType = teaLeafType;
    this.hasSugar = hasSugar;
  }

  getInfo() {
    const sugarText = this.hasSugar ? 'с сахаром' : 'без сахара';
    return `${super.getInfo()} Сорт чая: ${this.teaLeafType} (${sugarText}).`;
  }

  serve() {
    this.setTemperature(90);
    super.serve();
  }
}