let allStudents = [
  { name: 'Валя', age: 11 },
  { name: 'Таня', age: 24 },
  { name: 'Рома', age: 21 },
  { name: 'Надя', age: 34 },
  { name: 'Антон', age: 7 }
]

function createStudentsList(listArr) {
  let container = document.querySelector('.container');
  let list = document.createElement('ul');
  list.className = 'list';
  container.append(list);
  for (let i = 0; i < listArr.length; i++) {
    let item = document.createElement('li');
    let nameElement = document.createElement('h2');
    let ageElement = document.createElement('span');
    item.className = 'list__item';
    list.append(item);
    item.append(nameElement);
    item.append(ageElement);
    nameElement.textContent = listArr[i].name;
    ageElement.textContent = `Возраст: ${listArr[i].age} лет`;
  }
}

let button = document.querySelector('.button')
button.addEventListener('click', () => {
  createStudentsList(allStudents);
})
