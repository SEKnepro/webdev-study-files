"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TowerOfHanoi = void 0;
var Stack_1 = require("./Stack");
var TowerOfHanoi = /** @class */ (function () {
    function TowerOfHanoi(firstTower) {
        this.towers = [
            { name: 1, stack: firstTower },
            { name: 2, stack: new Stack_1.Stack() },
            { name: 3, stack: new Stack_1.Stack() },
        ];
        this.objCount = firstTower.size();
    }
    TowerOfHanoi.prototype.solve = function (n, from, to, idle) {
        if (n === void 0) { n = this.objCount; }
        if (from === void 0) { from = this.towers[0]; }
        if (to === void 0) { to = this.towers[2]; }
        if (idle === void 0) { idle = this.towers[1]; }
        if (n === 0) {
            return;
        }
        this.solve(n - 1, from, idle, to);
        // Извлекаем объект из исходной башни
        var movedObj = from.stack.pop();
        if (movedObj !== undefined) {
            // Логируем перемещение объекта с использованием JSON.stringify()
            console.log("\u0421\u0443\u0449\u043D\u043E\u0441\u0442\u044C ".concat(JSON.stringify(movedObj), " \u043F\u0435\u0440\u0435\u043C\u0435\u0449\u0435\u043D\u0430 \u0438\u0437 \u0431\u0430\u0448\u043D\u0438 ").concat(from.name, " \u0432 \u0431\u0430\u0448\u043D\u044E ").concat(to.name));
            // Перемещаем объект в целевую башню
            to.stack.push(movedObj);
        }
        else {
            throw new Error("\u041F\u043E\u043F\u044B\u0442\u043A\u0430 \u043F\u0435\u0440\u0435\u043C\u0435\u0441\u0442\u0438\u0442\u044C \u043D\u0435\u043E\u043F\u0440\u0435\u0434\u0435\u043B\u0451\u043D\u043D\u044B\u0439 \u043E\u0431\u044A\u0435\u043A\u0442 \u0438\u0437 \u0431\u0430\u0448\u043D\u0438 ".concat(from.name));
        }
        this.solve(n - 1, idle, to, from);
    };
    TowerOfHanoi.prototype.checkLastTower = function () {
        var tower = [];
        for (var i = 0; i < this.objCount; i++) {
            tower.push(this.towers[2].stack.pop());
        }
        console.log("\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u044F\u044F \u0431\u0430\u0448\u043D\u044F: ".concat(JSON.stringify(tower)));
    };
    return TowerOfHanoi;
}());
exports.TowerOfHanoi = TowerOfHanoi;
