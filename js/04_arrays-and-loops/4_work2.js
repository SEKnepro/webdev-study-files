let arr = [];
let count = 20;

for (n = 0; n < count; ++n) {
    arr.push(n+1);
};

let i = arr.length, j, temp;
while (--i > 0) {
    j = Math.floor(Math.random()*(i-1));
    temp = arr[j];
    arr[j] = arr[i];
    arr[i] = temp;
}
  console.log(arr);