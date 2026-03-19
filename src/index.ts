interface Car {
  id: number;
  manufacturer: string;
  model: string;
  year: number;
  condition: 'new' | 'used';
  price: number;
}

class CarCatalog {
  private cars: Car[] = [];
  private nextId: number = 1;

  createCar(
    manufacturer: string,
    model: string,
    year: number,
    condition: 'new' | 'used',
    price: number
  ): Car {
    const newCar: Car = {
      id: this.nextId++,
      manufacturer,
      model,
      year,
      condition,
      price,
    };
    this.cars.push(newCar);
    console.log(`✅ Машина добавлена: ${newCar.manufacturer} ${newCar.model}`);
    return newCar;
  }

  readAllCars(): Car[] {
    return this.cars;
  }

  readCarById(id: number): Car | undefined {
    return this.cars.find((car) => car.id === id);
  }

  updateCar(id: number, updates: Partial<Car>): boolean {
    const carIndex = this.cars.findIndex((car) => car.id === id);
    if (carIndex === -1) {
      console.log(`❌ Машина с ID ${id} не найдена`);
      return false;
    }
    this.cars[carIndex] = { ...this.cars[carIndex], ...updates, id };
    console.log(`✅ Машина с ID ${id} обновлена`);
    return true;
  }

  deleteCar(id: number): boolean {
    const carIndex = this.cars.findIndex((car) => car.id === id);
    if (carIndex === -1) {
      console.log(`❌ Машина с ID ${id} не найдена`);
      return false;
    }
    const deletedCar = this.cars.splice(carIndex, 1);
    console.log(
      `✅ Машина удалена: ${deletedCar[0].manufacturer} ${deletedCar[0].model}`
    );
    return true;
  }

  displayAllCars(): void {
    if (this.cars.length === 0) {
      console.log('📭 Каталог пуст');
      return;
    }
    console.log('\n🚗 Каталог машин:');
    console.log('='.repeat(100));
    console.log(
      `${'ID'.padEnd(5)} | ${'Производитель'.padEnd(20)} | ${'Модель'.padEnd(20)} | ${'Год'.padEnd(6)} | ${'Состояние'.padEnd(10)} | ${'Цена'.padEnd(10)}`
    );
    console.log('-'.repeat(100));
    this.cars.forEach((car) => {
      const conditionText = car.condition === 'new' ? 'Новая' : 'Б/У';
      console.log(
        `${car.id.toString().padEnd(5)} | ${car.manufacturer.padEnd(20)} | ${car.model.padEnd(20)} | ${car.year.toString().padEnd(6)} | ${conditionText.padEnd(10)} | $${car.price.toFixed(2).padEnd(9)}`
      );
    });
    console.log('='.repeat(100));
    console.log(`Всего машин: ${this.cars.length}\n`);
  }
}

function showMenu(): void {
  console.log('\n' + '='.repeat(50));
  console.log('📋 МЕНЮ УПРАВЛЕНИЯ КАТАЛОГОМ');
  console.log('='.repeat(50));
  console.log('1. ➕ Добавить новую машину');
  console.log('2. 📋 Показать все машины');
  console.log('3. 🔍 Найти машину по ID');
  console.log('4. ✏️  Обновить информацию о машине');
  console.log('5. 🗑️  Удалить машину');
  console.log('6. 🚪 Выход');
  console.log('='.repeat(50));
}

async function main(): Promise<void> {
  const catalog = new CarCatalog();
  const readline = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  const question = (query: string): Promise<string> => {
    return new Promise((resolve) => {
      readline.question(query, resolve);
    });
  };

  const runMenu = async (): Promise<void> => {
    showMenu();
    const choice = await question('Выберите пункт меню (1-6): ');

    try {
      switch (choice.trim()) {
        case '1':
          console.log('\n➕ ДОБАВЛЕНИЕ НОВОЙ МАШИНЫ');
          console.log('-'.repeat(50));
          const manufacturer = await question('Производитель (например, Toyota): ');
          const model = await question('Модель (например, Camry): ');
          const yearStr = await question('Год выпуска (например, 2023): ');
          const year = parseInt(yearStr);
          
          if (isNaN(year) || year < 1900 || year > 2026) {
            console.log('❌ Неверный год!');
            break;
          }
          
          const conditionInput = await question('Состояние (new - новая / used - б/у): ');
          const condition = conditionInput.trim().toLowerCase() === 'new' ? 'new' : 'used';
          
          const priceStr = await question('Цена (в долларах): ');
          const price = parseFloat(priceStr);
          
          if (isNaN(price) || price <= 0) {
            console.log('❌ Неверная цена!');
            break;
          }
          
          catalog.createCar(manufacturer, model, year, condition, price);
          break;

        case '2':
          catalog.displayAllCars();
          break;

        case '3':
          const idReadStr = await question('\nВведите ID машины для поиска: ');
          const idRead = parseInt(idReadStr);
          const car = catalog.readCarById(idRead);
          if (car) {
            console.log('\n✅ МАШИНА НАЙДЕНА:');
            console.log('-'.repeat(50));
            console.log(`ID: ${car.id}`);
            console.log(`Производитель: ${car.manufacturer}`);
            console.log(`Модель: ${car.model}`);
            console.log(`Год выпуска: ${car.year}`);
            console.log(`Состояние: ${car.condition === 'new' ? 'Новая' : 'Б/У'}`);
            console.log(`Цена: $${car.price.toFixed(2)}`);
            console.log('-'.repeat(50));
          } else {
            console.log(`❌ Машина с ID ${idRead} не найдена`);
          }
          break;

        case '4':
          const idUpdateStr = await question('\nВведите ID машины для обновления: ');
          const idUpdate = parseInt(idUpdateStr);
          
          const existingCar = catalog.readCarById(idUpdate);
          if (!existingCar) {
            console.log(`❌ Машина с ID ${idUpdate} не найдена`);
            break;
          }
          
          console.log('\n✏️  ОБНОВЛЕНИЕ ИНФОРМАЦИИ');
          console.log('-'.repeat(50));
          console.log('Доступные поля: manufacturer, model, year, condition, price');
          const field = await question('Какое поле обновить: ');
          const value = await question('Новое значение: ');
          
          const updates: any = {};
          
          if (field === 'year') {
            const yearValue = parseInt(value);
            if (isNaN(yearValue) || yearValue < 1900 || yearValue > 2026) {
              console.log('❌ Неверный год!');
              break;
            }
            updates.year = yearValue;
          } else if (field === 'price') {
            const priceValue = parseFloat(value);
            if (isNaN(priceValue) || priceValue <= 0) {
              console.log('❌ Неверная цена!');
              break;
            }
            updates.price = priceValue;
          } else if (field === 'condition') {
            updates.condition = value.trim().toLowerCase() === 'new' ? 'new' : 'used';
          } else if (field === 'manufacturer' || field === 'model') {
            updates[field] = value;
          } else {
            console.log('❌ Неверное имя поля!');
            break;
          }
          
          catalog.updateCar(idUpdate, updates);
          break;

        case '5':
          const idDeleteStr = await question('\nВведите ID машины для удаления: ');
          const idDelete = parseInt(idDeleteStr);
          catalog.deleteCar(idDelete);
          break;

        case '6':
          console.log('\n👋 Спасибо за использование каталога! До свидания!\n');
          readline.close();
          return;

        default:
          console.log('❌ Неверный выбор! Пожалуйста, выберите число от 1 до 6.');
      }
    } catch (error: unknown) {
      console.log('❌ Произошла ошибка:', error);
    }

    runMenu();
  };

  console.log('\n' + '🚗'.repeat(25));
  console.log('ДОБРО ПОЖАЛОВАТЬ В КАТАЛОГ АВТОМОБИЛЕЙ!');
  console.log('🚗'.repeat(25));
  console.log('\nСистема управления каталогом машин дилерского центра');
  console.log('Реализованы CRUD операции: Create, Read, Update, Delete');
  
  await runMenu();
}

main().catch((error: unknown) => {
  console.error('Ошибка при запуске приложения:', error);
  process.exit(1);
});