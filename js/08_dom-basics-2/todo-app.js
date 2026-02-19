(function () {

  let todoArr = [],
    listName = '';

  function localData(keyName, todoArr) {
    return localStorage.setItem(keyName, JSON.stringify(todoArr));
  }

  function createAppTitle(title) {
    let appTitle = document.createElement('h2'); // create h2
    appTitle.innerHTML = title;
    return appTitle;
  }

  function createTodoItemForm() {
    // create elements
    let form = document.createElement('form');
    let input = document.createElement('input');
    let buttonWrapper = document.createElement('div');
    let button = document.createElement('button');

    // add classes & other
    form.classList.add('input-group', 'mb-3');
    input.classList.add('form-control');
    input.placeholder = "Введите название нового дела";
    buttonWrapper.classList.add('input-group-append');
    button.classList.add('btn', 'btn-primary');
    button.textContent = 'Добавить дело';
    // add & remove disabled
    button.disabled = true;

    input.addEventListener('input', function (e) {
      e.preventDefault();
      if (input.value.length > 0) {
        button.disabled = false;
      } else if (input.value.length == 0) {
        button.disabled = true;
      }
    });
    // add elements to page
    buttonWrapper.append(button);
    form.append(input);
    form.append(buttonWrapper);
    return {
      form,
      input,
      button,
    };
  }

  function createTodoList() {
    let list = document.createElement('ul');
    list.classList.add('list-group')
    return list;
  };

  function createTodoItem(objItem) {
    let item = document.createElement('li');
    // кнопки помещаем в элемент, который красиво покажет их в одной группе
    let buttonGroup = document.createElement('div');
    let doneButton = document.createElement('button');
    let deleteButton = document.createElement('button');
    // устанавливаем стили для элемента списка, а также для размещения кнопок
    // в его правой части с помощью flex 
    item.classList.add('list-group-item', 'd-flex', 'justify-content-between', 'align-items-center');
    item.textContent = objItem.name;
    buttonGroup.classList.add('btn-group', 'btn-group-sm');
    doneButton.classList.add('btn', 'btn-success');
    doneButton.textContent = 'Готово';
    deleteButton.classList.add('btn', 'btn-danger');
    deleteButton.textContent = 'Удалить';

    // вкладываем кнопки в отдельный элемент, чтобы они объединились в один блок 
    buttonGroup.append(doneButton);
    buttonGroup.append(deleteButton);
    item.append(buttonGroup);

    if (objItem.done == true) {
      item.classList.toggle('list-group-item-success')
    }

    doneButton.addEventListener('click', function () {
      item.classList.toggle('list-group-item-success');
      for (const liArray of todoArr) {
        if (liArray.id == objItem.id) {
          liArray.done = !liArray.done
        }
      }
      localData(listName, todoArr)
    });

    deleteButton.addEventListener('click', function () {
      if (confirm('Вы уверены?')) {
        item.remove();
        for (let k = 0; k < todoArr.length; k++) {
          if (todoArr[k].id == objItem.id) {
            todoArr.splice(k, 1);
          }
        }
        localData(listName, todoArr)
      }
      // localData(keyName, todoArr)
      console.log(todoArr);
    });

    return {
      // приложению нужен доступ к самому элементу и кнопкам, чтобы обрабатывать события нажатия
      item,
      doneButton,
      deleteButton,
    }
  }

  function generateIdItem(arrId) {
    let startId = 0;
    for (let i of arrId) {
      if (startId <= i.id) {
        startId = i.id;
      }
    }
    return (startId + 1)
  }

  function createTodoApp(container, title, keyName) {
    let todoAppTitle = createAppTitle(title);
    let todoItemForm = createTodoItemForm();
    let todoList = createTodoList();

    listName = keyName

    container.append(todoAppTitle);
    container.append(todoItemForm.form);
    container.append(todoList);

    function backData(keyName) {
      let data = localStorage.getItem(keyName);
      if (data !== "" && data !== null) {
        todoArr = JSON.parse(data);
        for (const m of todoArr) {
          let todoItem = createTodoItem(m);
          todoList.append(todoItem.item);
        }
      }
    };

    backData(listName)

    todoItemForm.form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!todoItemForm.input.value) {
        return;
      }

      let todoArrItems = {
        id: generateIdItem(todoArr),
        name: todoItemForm.input.value,
        done: false,
      }

      let todoItem = createTodoItem(todoArrItems)

      todoArr.push(todoArrItems);
      console.log(todoArr);

      todoList.append(todoItem.item)
      todoItemForm.button.disabled = true
      todoItemForm.input.value = '';
      localData(listName, todoArr)

    })
    // backData(keyName)
    console.log(todoArr)
  }

  window.createTodoApp = createTodoApp;
})();