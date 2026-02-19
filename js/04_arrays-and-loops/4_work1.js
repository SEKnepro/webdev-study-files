let arr = [];
let n = 100;
let m = -5;
let count = 70;
let range = Math.abs(m - n);
let min = Math.min(n, m)

for (i = 0; i < count; ++i) {
    arr.push(Math.round(Math.random() * range) + min)
}

console.log(arr);