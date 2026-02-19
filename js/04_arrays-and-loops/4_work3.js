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

let index = -1;
//let = 23
let b = 5;

for (let a = 0; a < arr.length; ++a) {
	if (arr[a] === b) {
		index = a
	} 
}

if (index < 0) {
    console.log('элемент не найден')
}	else {
	console.log('индекс элемента =', index)
}