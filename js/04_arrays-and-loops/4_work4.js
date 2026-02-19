let arr1 = [2, 2, 17, 21, 45, 12, 54, 31, 53];
arr1 = arr1.reverse();
let arr2 = [12, 44, 23, 5];
let arr = [];

for (let i = 0; i <= arr1.length + arr2.length; ++i) {
    if (i < arr1.length) { 
        arr.unshift(arr1[i]);
    }
    if (i < arr2.length) {
        arr.push(arr2[i]);
    }
}

console.log(arr)