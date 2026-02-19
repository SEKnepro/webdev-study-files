let objects = [
  { name: 'Василий', surname: 'Васильев' },
  { name: 'Иван', surname: 'Иванов' },
  { name: 'Пётр', surname: 'Петров' }
]

function filter(arr, prop, value){
  let filteredObj = []
  for (arrayAll of arr) {
    if (arrayAll[prop] === value) {
      filteredObj.push(arrayAll)
    }
  }
  return filteredObj
}

let result = filter(objects, 'name', 'Пётр');
console.log(result);