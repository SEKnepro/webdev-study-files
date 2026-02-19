function newGame(count) {
  let arr = [];
  let firstCard = null
  let secondCard = null

  // create array with doubled numbers

  function createNumbersArray(count) {
    for (let i = 1; i <= count; i++) {
      arr.push(i, i)
    }
    return arr
  }

  // shuffle array of numbers

  function shuffle(arr) {
    for (let i = 0; i < arr.length; i++) {
      const j = Math.floor(Math.random() * arr.length)
      let temp = arr[i];
      arr[i] = arr[j];
      arr[j] = temp;
    }
    return arr;
  }

// html elements

  const body = document.querySelector('body')
  const section = document.createElement('section');
  let blockElement = document.createElement('div')
  let list = document.createElement('ul')
  section.classList.add('main')
  blockElement.classList.add('container')
  list.classList.add('main__list')

  body.append(section);
  section.append(blockElement)
  blockElement.append(list)

  // start game

  function startGame(count) {
    createNumbersArray(count)
    shuffle(arr)
    for (const cardNumber of arr) {
      let item = document.createElement('li')
      item.classList.add('main__item')
      item.textContent = cardNumber
      list.append(item)

      // play logic

      item.addEventListener('click', () => {
        if (item.classList.contains("open") || item.classList.contains("success")) {
          return
        }

        if (firstCard != null && secondCard != null) {
          firstCard.classList.remove("open");
          secondCard.classList.remove("open");
          firstCard = null;
          secondCard = null;
        }
        item.classList.add('open')

        if (firstCard === null) {
          firstCard = item;
        } else {
          secondCard = item;
        }

        if (firstCard != null && secondCard != null) {
          let firstCardNumber = firstCard.textContent;
          let secondCardNumber = secondCard.textContent;

          if (firstCardNumber === secondCardNumber) {
            firstCard.classList.add("success");
            secondCard.classList.add("success");

          }
        }

        // button play again

        if (arr.length === document.querySelectorAll(".success").length) {
          let button = document.createElement('button');
          button.classList.add('main__button');
          button.textContent = 'Сыграть ещё раз';
          blockElement.append(button);
          button.addEventListener('click', () => {
            blockElement.innerHTML = '';
            let arr = [];
            let firstCard = null;
            let secondCard = null;
            newGame(count)
          })
        }
      })
    }
  }
  startGame(count)
}
newGame(8)
