(function () {
  const studentsList = [
    // { name: 'АНТОН', surname: 'АКУНИН', middleName: 'А', birthDate: new Date(2000, 10, 30), startDate: 2022, faculty: 'Python' },
    // { name: 'АНТОН', surname: 'БКУНИН', middleName: 'Б', birthDate: new Date(2005, 10, 30), startDate: 2019, faculty: 'Python' },
    // { name: 'АНТОН', surname: 'АКУНИН', middleName: 'А', birthDate: new Date(2003, 1, 6), startDate: 2021, faculty: 'WEB' }
  ]

  let studentArr = [];

  function getBirthDateString(studentData) {
    const yyyy = studentData.birthDate.getFullYear();
    let mm = studentData.birthDate.getMonth() + 1;
    let dd = studentData.birthDate.getDate();
    let currentDate = ((new Date().getTime() - new Date(studentData.birthDate)) / (24 * 3600 * 365.25 * 1000)) | 0;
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
      let getFullName = array.name + ' ' + array.surname + ' ' + array.middleName;
      studentArr.push({ fio: getFullName, birthDate: array.birthDate, startDate: array.startDate, faculty: array.faculty, endDate: array.startDate + 4 })
    }
  }

  getNewArr(studentsList);
  console.log(studentArr);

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
    console.log(newArr)
    if (fioValue) newArr = filter(newArr, 'fio', fioValue)
    if (facultyValue) newArr = filter(newArr, 'faculty', facultyValue)
    if (startYearValue) newArr = filter(newArr, 'startDate', startYearValue)
    if (endYearValue) newArr = filter(newArr, 'endDate', endYearValue)
    console.log(newArr)
    renderStudentsTable(newArr)
  };

  document.querySelectorAll('.filter__input').forEach(input => input.addEventListener('input', () => renderFilter(studentArr)))

  function getYearsStudy(studentData) {
    let endYear = studentData.startDate + 4;
    let startYear = studentData.startDate;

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
      faculty = document.createElement('td');

    fullName.textContent = studentObj.fio;
    faculty.textContent = studentObj.faculty;
    birthDate.textContent = getBirthDateString(studentObj);
    startDate.textContent = getYearsStudy(studentObj);

    tableBody.append(tr);
    tr.append(fullName);
    tr.append(faculty);
    tr.append(birthDate);
    tr.append(startDate);

    return tr
  }

  // Этап 4. Создайте функцию отрисовки всех студентов. Аргументом функции будет массив студентов.Функция должна использовать ранее созданную функцию создания одной записи для студента.Цикл поможет вам создать список студентов.Каждый раз при изменении списка студента вы будете вызывать эту функцию для отрисовки таблицы.

  function renderStudentsTable(studentsArray) {
    tableBody.innerHTML = ""
    for (const student of studentsArray) {
      tableBody.append(getStudentItem(student));
      console.log(student)
    }
  }

  // Этап 5. К форме добавления студента добавьте слушатель события отправки формы, в котором будет проверка введенных данных.Если проверка пройдет успешно, добавляйте объект с данными студентов в массив студентов и запустите функцию отрисовки таблицы студентов, созданную на этапе 4.

  function validateForm() {
    // Получаем данные из формы
    const inputForm = document.getElementById('add-students')
    const name = document.getElementById('name').value.trim();
    const surname = document.getElementById('surname').value.trim();
    const middleName = document.getElementById('middlename').value.trim();
    const birthDat = document.getElementById('birthDate').value.trim();
    const startDate = document.getElementById('startYear').value.trim();
    const errorElement = document.createElement('div');

    if (inputForm.contains(document.querySelector('.validate__error'))) {
      document.querySelector('.validate__error').remove()
    }

    let yyyy = new Date(birthDat).getFullYear();
    let message = '';

    // Проверяем, заполнены ли все поля
    if (name === '' || surname === '' || middleName === '' || birthDat === '' || startDate === '') {
      message = 'Все поля обязательны для заполнения.'
      showError(message);
      return false;
    }

    // Проверяем дату рождения
    try {
      new Date(birthDat);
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
  document.getElementById('submit').addEventListener('click', function (e) {
    const name = document.getElementById('name').value;
    const surname = document.getElementById('surname').value;
    const middlename = document.getElementById('middlename').value;
    const birthDate = document.getElementById('birthDate').value;
    const startDate = document.getElementById('startYear').value;
    const facultyInput = document.getElementById('input-faculty').value;
    e.preventDefault();
    // if (!input.value) {
    //   return;
    // }

    if (validateForm()) {
      studentsList.push({ name: name, surname: surname, middleName: middlename, birthDate: new Date(birthDate), startDate: new Date(startDate).getFullYear(), faculty: facultyInput })
      console.log(studentsList)
      document.getElementById('name').value = '';
      document.getElementById('surname').value = '';
      document.getElementById('middlename').value = '';
      document.getElementById('birthDate').value = '';
      document.getElementById('startYear').value = '';
      document.getElementById('input-faculty').value = '';
    }
    getNewArr(studentsList);
    console.log(studentArr);
    renderStudentsTable(studentArr);
  });

  // Этап 5. Создайте функцию сортировки массива студентов и добавьте события кликов на соответствующие колонки.
  const sortStudent = (studentsArray, prop, dir = false) => studentArr.sort((a, b) => !dir ? a[prop] < b[prop] : a[prop] > b[prop] ? -1 : 1)
  const sortStudentFIO = (studentsArray, prop, dir = false) => studentArr.sort((a, b) => !dir ? a[prop] > b[prop] : a[prop] < b[prop] ? -1 : 1)
  document.querySelector('.table-head__date').addEventListener('click', function () {
    sortStudent(studentArr, 'birthDate', dir = true);
    renderStudentsTable(studentArr);
  })

  document.querySelector('.table-head__fio').addEventListener('click', function () {
    sortStudentFIO(studentArr, 'fio', dir = true),
      renderStudentsTable(studentArr)
  })

  document.querySelector('.table-head__faculty').addEventListener('click', function () {
    sortStudentFIO(studentArr, 'faculty', dir = true),
      renderStudentsTable(studentArr)
  })

  document.querySelector('.table-head__education-time').addEventListener('click', function () {
    sortStudentFIO(studentArr, 'startDate', dir = true),
      renderStudentsTable(studentArr)
  })

  renderStudentsTable(studentArr)
})()

