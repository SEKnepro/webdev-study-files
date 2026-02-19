// Work 3 //

let n = 500;
let m = 100;

let range = Math.abs(m - n);
let numberInRange = Math.round(Math.random() * range);
let min = Math.min(n, m);

console.log('Число:', min + numberInRange);