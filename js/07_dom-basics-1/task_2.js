let studentObj = {
  name: 'Игорь',
  age: 17
}

function createStudentCard() {
  let list = document.querySelector('.list');
  let item = document.createElement('div');
  let nameElement = document.createElement('h2');
  let ageElement = document.createElement('span');
  item.className = 'list__item';
  nameElement.textContent = studentObj.name;
  ageElement.textContent = 'Возраст: ' + studentObj.age + ' лет';
  list.append(item);
  item.append(nameElement);
  item.append(ageElement);
};

createStudentCard(studentObj)