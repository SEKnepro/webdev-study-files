// lesson_2.ts
// Основной интерфейс
interface IUser {
    readonly id: number;
    userName: string;
    surname: string;
    coins: number;
    age: number;
    nickname?: string;
  
    addCoin(amount: number): void;
  
    removeCoin(amount: number): void;
  
    getCoins(): string;
}

// Добавляем новое свойство в интерфейс
interface IUser {
    email: string;
}

// Интерфейс-наследник
interface IUserAdmin extends IUser {
    role: string;
}

// Класс, реализующий интерфейс-наследник
class Admin implements IUserAdmin {
    constructor(
        public readonly id: number,
        public userName: string,
        public surname: string,
        public readonly age: number,
        public email: string,
        public role: string,
        public coins: number = 0,
        public nickname?: string
    ) {}

    addCoin(amount: number): void {
        this.coins += amount;
    }

    removeCoin(amount: number): void {
        this.coins -= amount;
    }

    getCoins(): string {
        return `Количество монет: ${this.coins}`;
    }
}

const admin = new Admin(1, 'Kolyan', 'Kirovic', 25, 'ivan@gmail.com', 'admin', 5, 'kOlyan');
console.log(admin.getCoins());
admin.addCoin(10);
console.log(admin.getCoins());