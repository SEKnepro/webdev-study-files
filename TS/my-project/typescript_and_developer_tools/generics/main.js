"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var Stack_1 = require("./Stack");
var TowerOfHanoi_1 = require("./TowerOfHanoi");
var GenericInterface_1 = require("./GenericInterface");
// Количество дисков
var diskCount = 5;
// Создаем башню с кольцами
var initialTowerWithDisks = new Stack_1.Stack();
for (var i = 0; i < diskCount; i++) {
    initialTowerWithDisks.push({
        diameter: diskCount - i,
        color: "Color".concat(diskCount - i)
    });
}
var towerOfHanoiWithDisks = new TowerOfHanoi_1.TowerOfHanoi(initialTowerWithDisks);
towerOfHanoiWithDisks.solve();
towerOfHanoiWithDisks.checkLastTower();
// Пример с простыми числами
var initialTowerWithInts = new Stack_1.Stack();
for (var i = 0; i < diskCount; i++) {
    initialTowerWithInts.push(diskCount - i);
}
var towerOfHanoiWithInts = new TowerOfHanoi_1.TowerOfHanoi(initialTowerWithInts);
towerOfHanoiWithInts.solve();
towerOfHanoiWithInts.checkLastTower();
// Пример с простыми строками
var initialTowerWithStrings = new Stack_1.Stack();
for (var i = 0; i < diskCount; i++) {
    initialTowerWithStrings.push("".concat(String.fromCharCode(96 + diskCount - i)));
}
var towerOfHanoiWithStrings = new TowerOfHanoi_1.TowerOfHanoi(initialTowerWithStrings);
towerOfHanoiWithStrings.solve();
towerOfHanoiWithStrings.checkLastTower();
// Демонстрация использования интерфейса IContainer и функции getValue
// Контейнер с числом
var containerWithNumber = { value: 42 };
console.log("\u0417\u043D\u0430\u0447\u0435\u043D\u0438\u0435 \u0432 \u043A\u043E\u043D\u0442\u0435\u0439\u043D\u0435\u0440\u0435 \u0441 \u0447\u0438\u0441\u043B\u043E\u043C: ".concat((0, GenericInterface_1.getValue)(containerWithNumber)));
// Контейнер со строкой
var containerWithString = { value: "Hello, World!" };
console.log("\u0417\u043D\u0430\u0447\u0435\u043D\u0438\u0435 \u0432 \u043A\u043E\u043D\u0442\u0435\u0439\u043D\u0435\u0440\u0435 \u0441\u043E \u0441\u0442\u0440\u043E\u043A\u043E\u0439: ".concat((0, GenericInterface_1.getValue)(containerWithString)));
// Контейнер с кольцом
var containerWithDisk = { value: { diameter: 3, color: "Red" } };
console.log("\u0417\u043D\u0430\u0447\u0435\u043D\u0438\u0435 \u0432 \u043A\u043E\u043D\u0442\u0435\u0439\u043D\u0435\u0440\u0435 \u0441 \u043A\u043E\u043B\u044C\u0446\u043E\u043C: ".concat(JSON.stringify((0, GenericInterface_1.getValue)(containerWithDisk))));
