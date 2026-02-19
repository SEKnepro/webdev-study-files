// Work 1 //

let x1 = -5;
let y1 = 8;

let x2 = 10;
let y2 = 5;

let cathetus1 = Math.abs(x1 - x2);
let cathetus2 = Math.abs(y1 - y2);

let s = cathetus1 * cathetus2;

console.log('S=',s);

// Work 2 //

let a = 13.123456789;
let b = 2.123;
let n = 5;

let aNormalized = Math.floor((a - Math.floor(a)) * Math.pow(10, n));

let bNormalized = Math.floor((b - Math.floor(b)) * Math.pow(10, n));

console.log('Дробная часть a > Дробная часть b:', aNormalized > bNormalized);
console.log('Дробная часть a < Дробная часть b:',  aNormalized < bNormalized);
console.log('Дробная часть a ≥ Дробная часть b:',  aNormalized >= bNormalized);
console.log('Дробная часть a ≤ Дробная часть b:',  aNormalized <= bNormalized);
console.log('Дробная часть a = Дробная часть b:',  aNormalized === bNormalized);
console.log('Дробная часть a ≠ Дробная часть b:',  aNormalized !== bNormalized);


