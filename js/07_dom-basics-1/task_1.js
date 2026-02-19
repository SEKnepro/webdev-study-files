function createStudentCard(name, age) {
  let list = document.querySelector('.list');
  let item = document.createElement('div');
  let nameElement = document.createElement('h2');
  let ageElement = document.createElement('span');
  item.className = 'list__item';
  nameElement.textContent = name;
  ageElement.textContent = 'Возраст: ' + age + ' лет';
  list.append(item);
  item.append(nameElement);
  item.append(ageElement);
};

createStudentCard('Игорь', '17')
