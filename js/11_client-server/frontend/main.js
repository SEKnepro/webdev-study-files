  ( function () {
  const studentsList = []

  let studentArr = [];

  async function loadStudentsTable() {
    const response = await fetch('http://localhost:3000/api/students');
    const studentList = await response.json();

    getNewArr(studentList)
    console.log(studentArr)
    renderStudentsTable(studentArr)
  }
  loadStudentsTable()

  function getBirthDateString(studentData) {
    let birth = studentData.birthday
    const yyyy = birth.getFullYear();
    let mm = birth.getMonth() + 1;
    let dd = birth.getDate();
    let currentDate = ((new Date().getTime() - birth) / (24 * 3600 * 365.25 * 1000)) | 0;
    if (dd < 10) { dd = '0' + dd; }
    if (mm < 10) { mm = '0' + mm; }
    if (currentDate % 10 === 1 && currentDate !== 11) {
      return dd + '.' + mm + '.' + yyyy + ' (' + currentDate + ' год)';
    } else if (currentDate % 10 < 5 && currentDate % 10 > 1 && currentDate != 12 && currentDate !== 13 && currentDate !== 14) {
      return dd + '.' + mm + '.' + yyyy + ' (' + currentDate + ' года)';
    } else {
      return dd + '.' + mm + '.' + yyyy + ' (' + currentDate + ' лет)';
    }
  }

  function getNewArr(studentObj) {
    studentArr = [];
    for (let array of studentObj) {
      let getFullName = array.name + ' ' + array.surname + ' ' + array.lastname;
      studentArr.push({fio: getFullName, birthday: new Date(array.birthday), startDate: parseInt(array.studyStart), faculty: array.faculty, endDate: parseInt(array.studyStart) + 4, id: array.id })
    }
  }

  function filter(arr, prop, value) {
    let filteredStudentArr = [];
    let copy = [...arr];
    for (let student of copy) {
      if (String(student[prop]).toLowerCase().includes(value)) filteredStudentArr.push(student);
    }
    return filteredStudentArr
  }

  function renderFilter(arr) {
    const list = document.querySelector('.table__body')
    list.innerHTML = '';

    const fioValue = document.getElementById('filter-fio').value.toLowerCase(),
      facultyValue = document.getElementById('filter-faculty').value.toLowerCase(),
      startYearValue = document.getElementById('filter-startYear').value.toLowerCase(),
      endYearValue = document.getElementById('filter-endYear').value.toLowerCase()

    let newArr = [...arr]
    if (fioValue) newArr = filter(newArr, 'fio', fioValue)
    if (facultyValue) newArr = filter(newArr, 'faculty', facultyValue)
    if (startYearValue) newArr = filter(newArr, 'startDate', startYearValue)
    if (endYearValue) newArr = filter(newArr, 'endDate', endYearValue)
    renderStudentsTable(newArr)
  };

  document.querySelectorAll('.filter__input').forEach(input => input.addEventListener('input', () => renderFilter(studentArr)))

  function getYearsStudy(studentData) {
    let startYear = studentData.startDate;
    let endYear = studentData.endDate;

    const currentDate = new Date();

    // Получаем разницу между текущим годом и годом начала курса
    const yearDifference = currentDate.getFullYear() - startYear;

    // Возвращаем курс

    const number = yearDifference + (currentDate.getMonth() >= 8 ? 1 : 0)
    let result = null;
    if (number === 0) result = 'Абитуриент';
    else if (number >= 5) result = 'Завершен';
    else result = number + ' курс'
    return startYear + '-' + endYear + ' (' + result + ')';
  }

  // Этап 3. Создайте функцию вывода одного студента в таблицу, по аналогии с тем, как вы делали вывод одного дела в модуле 8. Функция должна вернуть html элемент с информацией и пользователе.У функции должен быть один аргумент - объект студента.

  const tableBody = document.querySelector('.table__body');

  function getStudentItem(studentObj) {
    const tr = document.createElement('tr'),
      fullName = document.createElement('td'),
      birthDate = document.createElement('td'),
      startDate = document.createElement('td'),
      faculty = document.createElement('td'),
      remove = document.createElement('td');
      remove.classList.add('remove-button');

    fullName.textContent = studentObj.fio;
    faculty.textContent = studentObj.faculty;
    birthDate.textContent = getBirthDateString(studentObj);
    startDate.textContent = getYearsStudy(studentObj);

    tableBody.append(tr);
    tr.append(fullName);
    tr.append(faculty);
    tr.append(birthDate);
    tr.append(startDate);
    tr.append(remove);

    // actions

    remove.addEventListener('click', function () {
      if (confirm('Вы уверены?')) {
        tr.remove();
        fetch(`http://localhost:3000/api/students/${studentObj.id}`, {
              method: 'DELETE',
        });
        console.log(studentObj.id)
      }
    })

    return tr
  }

  // Этап 4. Создайте функцию отрисовки всех студентов. Аргументом функции будет массив студентов.Функция должна использовать ранее созданную функцию создания одной записи для студента.Цикл поможет вам создать список студентов.Каждый раз при изменении списка студента вы будете вызывать эту функцию для отрисовки таблицы.

  function renderStudentsTable(studentsArray) {
    tableBody.innerHTML = ""
    for (const student of studentsArray) {
      tableBody.append(getStudentItem(student));
    }
  }

  // Этап 5. К форме добавления студента добавьте слушатель события отправки формы, в котором будет проверка введенных данных.Если проверка пройдет успешно, добавляйте объект с данными студентов в массив студентов и запустите функцию отрисовки таблицы студентов, созданную на этапе 4.

  function validateForm() {
    // Получаем данные из формы
    const inputForm = document.getElementById('add-students');
    const name = document.getElementById('name').value.trim();
    const surname = document.getElementById('surname').value.trim();
    const lastname = document.getElementById('middlename').value.trim();
    const birthday = document.getElementById('birthDate').value.trim();
    const startDate = document.getElementById('startYear').value.trim();
    const errorElement = document.createElement('div');

    if (inputForm.contains(document.querySelector('.validate__error'))) {
      document.querySelector('.validate__error').remove()
    }

    let yyyy = new Date(birthday).getFullYear();
    let message = '';

    // Проверяем, заполнены ли все поля
    if (name === '' || surname === '' || lastname === '' || birthday === '' || startDate === '') {
      message = 'Все поля обязательны для заполнения.'
      showError(message);
      return false;
    }

    // Проверяем дату рождения
    try {
      new Date(birthday);
    } catch (e) {
      message = 'Дата рождения должна быть в формате "дд.мм.гггг".'
      showError(message);
      return false;
    }

    if (yyyy < 1900 || yyyy > new Date().getFullYear()) {
      message = 'Ого! Такое возможно? Укажите реальную дату'
      showError(message);
      return false;
    }

    // Проверяем год начала обучения
    if (parseInt(startDate) < 2000 || parseInt(startDate) > new Date().getFullYear()) {
      message = 'Год начала обучения должен быть в диапазоне от 2000 до текущего года.'
      showError(message);
      return false;
    }

    return true;

    function showError(message) {
      errorElement.classList.add('validate__error');
      errorElement.textContent = message;
      errorElement.style.display = 'block';
      errorElement.style.color = 'red';
      inputForm.append(errorElement);
    }
  }

  // Прикрепляем обработчик события к кнопке "Добавить студента"
  document.getElementById('submit').addEventListener('click', async e => {
    const name = document.getElementById('name').value;
    const surname = document.getElementById('surname').value;
    const lastname = document.getElementById('middlename').value;
    const birthday = document.getElementById('birthDate').value;
    const startDate = document.getElementById('startYear').value;
    const facultyInput = document.getElementById('input-faculty').value;
    e.preventDefault();

    if (validateForm()) {
      const response = await fetch('http://localhost:3000/api/students', {
      method: 'POST',
      body: JSON.stringify({
        name: name,
        surname: surname,
        lastname: lastname,
        birthday: birthday,
        studyStart: startDate,
        faculty: facultyInput
      }),
      headers: {
        'Content-Type': 'application/json',
      }
    });


      document.getElementById('name').value = '';
      document.getElementById('surname').value = '';
      document.getElementById('middlename').value = '';
      document.getElementById('birthDate').value = '';
      document.getElementById('startYear').value = '';
      document.getElementById('input-faculty').value = '';
    }
    loadStudentsTable()
  });

  const sortStudent = (studentsArray, prop, dir = false) => studentArr.sort((a, b) => !dir ? a[prop] < b[prop] : a[prop] > b[prop] ? -1 : 1)
  const sortStudentFIO = (studentsArray, prop, dir = false) => studentArr.sort((a, b) => !dir ? a[prop] > b[prop] : a[prop] < b[prop] ? -1 : 1)
  document.querySelector('.table-head__date').addEventListener('click', () => {
    sortStudent(studentArr, 'birthday', dir = true);
    renderStudentsTable(studentArr);
  })

  document.querySelector('.table-head__fio').addEventListener('click', () => {
    sortStudentFIO(studentArr, 'fio', dir = true),
      renderStudentsTable(studentArr)
  })

  document.querySelector('.table-head__faculty').addEventListener('click', () => {
    sortStudentFIO(studentArr, 'faculty', dir = true),
      renderStudentsTable(studentArr)
  })

  document.querySelector('.table-head__education-time').addEventListener('click', () => {
    sortStudentFIO(studentArr, 'startDate', dir = true),
      renderStudentsTable(studentArr)
  })
})()

