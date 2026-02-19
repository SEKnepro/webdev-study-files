(function () {
  let newClient
  const openClass = 'opened';
  const nameWindow = document.querySelector('.new-client__name');
  const clientSave = document.querySelector('.new-client__save-btn');
  const showClientId = document.querySelector('.new-client__id-number');
  const confirmDelete = document.querySelector('.confirm__delete-btn');
  const confirmCancel = document.querySelector('.confirm__cancel');
  const confirmClose = document.querySelector('.confirm__close-btn');
  const errorBlock = document.querySelector('.popup__error-messages'); // Контейнер для ошибок


  function openWindow(windowClass, id) {
    let window = document.querySelector(windowClass)
    const idWindow = document.querySelector('.new-client__id');
    window.classList.toggle(openClass)

    if (id == undefined) {
      idWindow.style.display = 'none'
      nameWindow.textContent = 'Новый клиент';
      cancelClientButton.textContent = 'Отмена ';
    } else {
      idWindow.style.display = 'block'
      const name = document.getElementById('name');
      const surname = document.getElementById('surname');
      const lastName = document.getElementById('middlename');

      placeholders.forEach((placeholder) => {
        placeholder.classList.add('placeholder-hidden');
      });

      async function loadClientWindow() {
        const response = await fetch(`http://localhost:3000/api/clients/${id}`);
        const client = await response.json();

        const contacts = client.contacts

        name.value = client.name;
        surname.value = client.surname;
        lastName.value = client.lastName;
        contacts.forEach(contact => {
          addContact(contact)
        })
      }
      loadClientWindow()
      nameWindow.textContent = 'Изменить данные';
      showClientId.textContent = id
      cancelClientButton.textContent = 'Удалить клиента';
      cancelClientButton.addEventListener('click', function () {
        fetch(`http://localhost:3000/api/clients/${id}`, {
          method: 'DELETE',
        });
        closeWindow('.new-client')
      })
    }
  }

  const listContacts = document.querySelector('.new-client__contact-list');
  let placeholders = document.querySelectorAll('.form__placeholder');
  function clearWindow() {
    formInputs.forEach(input => {
      input.value = '';
      placeholders.forEach(placeholder => placeholder.classList.remove('placeholder-hidden'));
    });
    listContacts.textContent = '';
    showClientId.textContent = '';
    errorBlock.innerHTML = ''
  }

  function closeWindow(windowClass) {
    let window = document.querySelector(windowClass);
    window.classList.remove(openClass);
    clearWindow()
    loadClientsTable()
  }

  function addContact(contact) {
    const listContacts = document.querySelector('.new-client__contact-list');
    const itemContacts = document.createElement('li');
    const selectContacts = document.createElement('select');
    const inputContacts = document.createElement('input');
    const removeContacts = document.createElement('button');
    let typeContacts = ['Телефон', 'Email', 'Facebook', 'VK', 'Другое'];

    if (contact !== undefined) {
      inputContacts.value = contact.value
    }

    itemContacts.classList.add('new-client__contact-item');
    selectContacts.classList.add('new-client__select', 'select');
    inputContacts.classList.add('new-client__contact-input');
    removeContacts.classList.add('new-client__remove-contact');
    inputContacts.placeholder = 'Введите данные контакта'

    typeContacts.forEach((type, i) => {
      const optionContacts = document.createElement('option');
      optionContacts.classList.add('select__option');
      optionContacts.value = i;
      optionContacts.innerHTML = type;

      if (contact !== undefined && contact.type === type) {
        optionContacts.selected = true;
      }
      selectContacts.append(optionContacts);
    });

    itemContacts.append(selectContacts, inputContacts, removeContacts);
    listContacts.append(itemContacts);

    const items = document.querySelectorAll('.new-client__contact-item');
    const buttons = document.querySelectorAll('.new-client__remove-contact');

    buttons.forEach((button, i) => {
      button.addEventListener('click', () => items[i].remove());
      if (i === 10) addContactButton.remove();
    });
  }

  let addClientButton = document.querySelector('.clients__btn');
  let closeClientButton = document.querySelector('.new-client__close-btn');
  let cancelClientButton = document.querySelector('.new-client__remove');
  let backgroundShadow = document.querySelector('.new-client');
  let addContactButton = document.querySelector('.new-client__btn');

  addContactButton.addEventListener('click', function () {
    addContact();
  })

  addClientButton.addEventListener('click', () => openWindow('.new-client', newClient));
  closeClientButton.addEventListener('click', () => closeWindow('.new-client'));
  cancelClientButton.addEventListener('click', () => closeWindow('.new-client'));
  backgroundShadow.addEventListener('click', function (e) {
    if ((e.target) == (backgroundShadow)) {
      closeWindow('.new-client')
    }
  });

  function checkInput() {
    const label = this.previousElementSibling; // Находим следующий элемент, label

    if (this.value !== '') {
      label.classList.add('placeholder-hidden'); // Скрываем label, если в поле есть текст
    } else {
      label.classList.remove('placeholder-hidden'); // Показываем label, если поле пустое
    }
  }

  // Выбираем все элементы с классом form__input
  let formInputs = document.querySelectorAll('.form__input');

  // Присваиваем каждому обработчики событий
  formInputs.forEach(input => {
    input.addEventListener('input', checkInput);
    input.addEventListener('change', checkInput);
  });

  // actions

  clientSave.addEventListener('click', async e => {
    e.preventDefault();

    const id = document.querySelector('.new-client__id-number').textContent;
    let name = document.getElementById('name').value.trim();
    let surname = document.getElementById('surname').value.trim();
    let lastName = document.getElementById('middlename').value.trim();

    const contactItems = document.querySelectorAll('.new-client__contact-item');
    let contactsArr = [];
    let validationErrors = [];

    // Проверка имени, фамилии и отчества
    const validateNameField = (field, fieldName) => {
      const regex = /^[A-Za-zА-Яа-яЁё]+$/; // Только буквы
      if (!regex.test(field)) {
        validationErrors.push(`${fieldName} должно содержать только буквы.`);
      }
      // регистр
      return field.charAt(0).toUpperCase() + field.slice(1).toLowerCase();
    };

    name = validateNameField(name, 'Имя');
    surname = validateNameField(surname, 'Фамилия');
    lastName = validateNameField(lastName, 'Отчество');

    // Проверка контактов
    contactItems.forEach(item => {
      const typeSelect = item.querySelector('.new-client__select');
      const contactInput = item.querySelector('.new-client__contact-input');

      const contactType = typeSelect.options[typeSelect.selectedIndex].text;
      const contactValue = contactInput.value.trim();

      if (contactType === 'Телефон') {
        if (!/^[0-9]+$/.test(contactValue)) {
          validationErrors.push('Телефон должен содержать только цифры');
        }
      } else if (contactType === 'Email') {
        if (!/@/.test(contactValue)) {
          validationErrors.push('Проверьте правильность написания Email');
        }
      }

      contactsArr.push({
        type: contactType,
        value: contactValue
      });
    });

    // Если есть ошибки валидации, отображаем их и прекращаем выполнение
    if (validationErrors.length > 0) {
      showErrors(validationErrors);
      return;
    }

    try {
      let response;
      const url = id === ''
        ? 'http://localhost:3000/api/clients'
        : `http://localhost:3000/api/clients/${id}`;
      const method = id === '' ? 'POST' : 'PATCH';

      response = await fetch(url, {
        method: method,
        body: JSON.stringify({
          name: name,
          surname: surname,
          lastName: lastName,
          contacts: contactsArr
        }),
        headers: {
          'Content-Type': 'application/json',
        }
      });

      if (response.ok) {
        closeWindow('.new-client');
      } else if ([422, 404].includes(response.status) || response.status >= 500) {
        const responseData = await response.json();

        // Если сервер возвращает ошибки в виде массива объектов
        const errors = responseData.errors || [{ message: "Что-то пошло не так..." }];
        showErrors(errors);
      } else {
        throw new Error("Unexpected error");
      }
    } catch (error) {
      showErrors(["Что-то пошло не так..."]); // Если произошла непредвиденная ошибка
      console.error(error);
    }
  });

  // Функция для отображения ошибок
  function showErrors(errors) {
    errorBlock.innerHTML = ''; // Очистить предыдущие сообщения

    errors.forEach(error => {
      const errorMsg = document.createElement('p');
      errorMsg.className = 'error-message';

      // Если error — объект, извлекаем его сообщение
      if (typeof error === 'object' && error.message) {
        errorMsg.textContent = error.message;
      } else {
        // Если это строка, используем её как текст
        errorMsg.textContent = String(error);
      }

      errorBlock.appendChild(errorMsg);
    });
  }

  function debounce(func, delay) {
    let timeout;
    return function (...args) {
      clearTimeout(timeout);
      timeout = setTimeout(() => func.apply(this, args), delay);
    };
  }

  // Функция для запроса данных из API
  let contactsData = []
  async function fetchContacts(query) {
    try {
      // Запрос данных с использованием введенного поискового запроса
      const response = await fetch(`http://localhost:3000/api/clients?search=${query}`);
      const data = await response.json();
      // Отрисовка данных в таблице
      renderClientsTable(data);
    } catch (error) {
      console.error('Ошибка при запросе данных:', error);
    }
  }

  const searchInput = document.querySelector('.header__input');
  searchInput.addEventListener('keydown', debounce((event) => {
    const query = event.target.value;
    if (query.length > 0) {
      fetchContacts(query);
    }
    if (query.length == 0) {
      loadClientsTable()
    }
  }, 300));

  function convertDateFormat(isoDateString) {
    // Создаем объект Date из строки
    const date = new Date(isoDateString);

    // Извлекаем необходимые компоненты даты и времени
    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const year = date.getFullYear();
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2,
      '0');

    // Формируем строку в нужном формате
    const formattedDate = `${day}.${month}.${year} ${hours}:${minutes}`;

    return formattedDate;
  }

  const tableHeaders = document.querySelectorAll(".click-sort");

  // Основная функция для загрузки и сортировки данных
  async function fetchDataAndSort(column, currentDirection) {
    try {
      const response = await fetch('http://localhost:3000/api/clients');
      const rawData = await response.json();

      // Добавляем свойство fio для каждого клиента
      const data = rawData.map(client => ({
        ...client,
        fio: `${client.surname} ${client.name} ${client.lastName}`.trim(),
      }));

      // Сортируем данные
      const sortedData = sortData(data, column, currentDirection);
      console.log(sortedData);
      // Рендерим отсортированные данные
      renderClientsTable(sortedData);
    } catch (error) {
      console.error('Error fetching or sorting data:', error);
    }
  }

  // Функция сортировки
  function sortData(data, column, direction) {
    return data.sort((a, b) => {
      let valA = a[column];
      let valB = b[column];

      // Для дат преобразуем строки в объекты Date
      if (column === 'createdAt' || column === 'updatedAt') {
        valA = new Date(valA);
        valB = new Date(valB);
      }

      if (direction === 'asc') {
        return valA > valB ? 1 : valA < valB ? -1 : 0;
      } else {
        return valA < valB ? 1 : valA > valB ? -1 : 0;
      }
    });
  }
  let sortState = {}
  // Добавляем обработчики событий на заголовки таблицы
  tableHeaders.forEach(header => {
    header.addEventListener("click", async () => {
      const column = header.getAttribute('data-column'); // Получаем название колонки
      const direction = sortState[column] === 'asc' ? 'desc' : 'asc'; // Определяем направление
      sortState[column] = direction;

      await fetchDataAndSort(column, direction); // Сортируем данные
      updateSortIcons(header, direction)
    });
  });

  function updateSortIcons(activeHeader, direction) {
    tableHeaders.forEach(header => {
      const icon = header.querySelector('.sort-icon');
      if (icon) {
        icon.classList.remove('asc', 'desc'); // Сброс иконок
        if (header === activeHeader) {
          icon.classList.add(direction); // Устанавливаем направление
        }
      }
    });
  }

  const tableBody = document.querySelector('.table__body');

  function getClientItem(clientObj) {
    const tr = document.createElement('tr'),
      id = document.createElement('td'),
      fio = document.createElement('td'),
      createdDate = document.createElement('td'),
      lastChanges = document.createElement('td'),
      contacts = document.createElement('td'),
      time = document.createElement('span'),
      clientActions = document.createElement('td'),
      editButton = document.createElement('button'),
      remove = document.createElement('button');

    const elements = [id, fio, createdDate, lastChanges, contacts, clientActions];

    // Добавляем класс каждому элементу
    elements.forEach(element => {
      element.classList.add('table__row');
    });
    editButton.classList.add('edit-button')
    remove.classList.add('remove-button');
    tr.classList.add('table__item');
    contacts.classList.add('table__contacts');
    time.classList.add('table__time');

    function getIconClass(clientObj) {
      switch (clientObj) {
        case 'Телефон':
          return 'icon-phone';
        case 'VK':
          return 'icon-vk';
        case 'Facebook':
          return 'icon-fb'
        case 'Email':
          return 'icon-mail'
        case 'Другое':
          return 'icon-other'
        default:
          return ''; // По умолчанию без иконки
      }
    }

    clientObj.contacts.forEach(contact => {
      const iconContainer = document.createElement('div');
      iconContainer.className = `icon-container ${getIconClass(contact.type)}`;

      // Tooltip
      const tooltip = document.createElement('span');
      tooltip.className = 'tooltip';
      tooltip.textContent = `${contact.type}: ${contact.value}`;

      iconContainer.appendChild(tooltip); // Добавляем tooltip к иконке
      contacts.appendChild(iconContainer); // Добавляем иконку в ячейку
    });

    id.textContent = clientObj.id
    fio.textContent = clientObj.surname + ' ' + clientObj.name + ' ' + clientObj.lastName;
    const [addDate, addTiming] = convertDateFormat(clientObj.createdAt).split(' ');
    const [updDate, updTiming] = convertDateFormat(clientObj.updatedAt).split(' ');

    const lastChangesDate = document.createElement('p');
    const lastChangesTime = document.createElement('span');

    lastChangesDate.classList.add('table__date');
    lastChangesTime.classList.add('table__time');

    lastChangesTime.textContent = updTiming;

    lastChangesDate.textContent = updDate;
    lastChangesDate.append(lastChangesTime);
    lastChanges.append(lastChangesDate);

    // Для createdDate
    const createdDateElement = document.createElement('p');
    const createdTimeElement = document.createElement('span');

    createdDateElement.classList.add('table__date');
    createdTimeElement.classList.add('table__time');

    createdTimeElement.textContent = addTiming;
    createdDateElement.textContent = addDate;

    createdDateElement.append(createdTimeElement);
    createdDate.append(createdDateElement);

    editButton.textContent = 'Изменить'
    remove.textContent = 'Удалить'

    tableBody.append(tr);
    tr.append(id, fio, createdDate, lastChanges, contacts, clientActions);
    clientActions.append(editButton, remove);

    // actions

    const backgroundConfirm = document.querySelector('.confirm')

    remove.addEventListener('click', function () {
      openWindow('.confirm')
      console.log(clientObj.id)
      backgroundConfirm.addEventListener('click', function (e) {
        if ((e.target) == (backgroundConfirm)) {
          closeWindow('.confirm');
        }
      });
      confirmClose.addEventListener('click', () => closeWindow('.confirm'));
      confirmCancel.addEventListener('click', () => closeWindow('.confirm'));
      confirmDelete.addEventListener('click', function () {
        fetch(`http://localhost:3000/api/clients/${clientObj.id}`, {
          method: 'DELETE',
        });
        loadClientsTable()
        closeWindow('.confirm');
      });
    })

    editButton.addEventListener('click', () => openWindow('.new-client', clientObj.id));

    return tr
  }

  function renderClientsTable(clientsArray) {
    tableBody.innerHTML = ""
    for (const client of clientsArray) {
      tableBody.append(getClientItem(client));
    }
  }

  async function loadClientsTable() {
    const response = await fetch('http://localhost:3000/api/clients');
    const clientsList = await response.json();
    contactsData = clientsList
    renderClientsTable(clientsList)
  }
  loadClientsTable()
})()