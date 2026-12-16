export class Drink {
  #temperature;

  constructor(name, size, price, temperature) {
    if (new.target === Drink) {
      throw new Error('Нельзя создать экземпляр абстрактного класса Drink напрямую.');
    }

    this.name = name;
    this.size = size;
    this.price = price;
    this.#temperature = temperature;
  }

  getInfo() {
    return `${this.name} (${this.size}) — ${this.price} руб. Температура: ${this.#temperature}°C.`;
  }

  getTemperature() {
    return this.#temperature;
  }

  setTemperature(newTemp) {
    if (typeof newTemp !== 'number') {
      console.error('Температура должна быть числом.');
      return;
    }
    this.#temperature = newTemp;
    console.log(`[Температура] Для "${this.name}" установлена температура: ${this.#temperature}°C.`);
  }

  #prepare() {
    console.log(`[Приготовление] Начинаем готовить: ${this.name} (${this.size})...`);
  }

  serve() {
    this.#prepare();
    console.log(`[Подача] Напиток "${this.name}" готов и подан клиенту!`);
  }
}