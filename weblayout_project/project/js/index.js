document.querySelector('#burger').addEventListener('click', function () {
  document.querySelector('.burger').classList.toggle('right__block-burger_active')
  document.querySelector('.header__top-nav').classList.toggle('header__nav__active')
  document.querySelector('.header__bottom-nav').classList.toggle('header__b-nav__active')
});

document.querySelector('.header__btn-now').addEventListener('click', function () {
  document.querySelector('.header__btn-now .header-play').classList.toggle('play-unactive')
  document.querySelector('.header__btn-now .header-pause').classList.toggle('pause-active')
})

const btnBefore = document.querySelectorAll('.header__btn-before')

for (let button of btnBefore) {
  button.addEventListener("click", e => {
    let activeBtn = document.querySelector('pause')
    if (activeBtn && activeBtn !== e.target) {
      activeBtn.classList.remove('pause')
    }
    button.classList.toggle('pause')
  });
}

const buttons = document.querySelectorAll('.podcasts-list__play-btn')

for (let button of buttons) {
  button.addEventListener("click", e => {
    let activeBtn = document.querySelector('pause')
    if (activeBtn && activeBtn !== e.target) {
      activeBtn.classList.remove('pause')
    }
    button.classList.toggle('pause')
  });
}

$(function () {
  $(".guests__list").accordion({
      collapsible: true,
      active: false,
  });
  $(".guests__tabs").css("height", "auto")
});

document.querySelectorAll('.author-tabs-btn').forEach(function (tabsBtn) {
  tabsBtn.addEventListener('click', function (e) {
      const path = e.currentTarget.dataset.path;
      document.querySelectorAll('.author-tabs-btn').forEach(function (btn) {
          btn.classList.remove('active-tabs-btn')
      });
      e.currentTarget.classList.add('active-tabs-btn');

      document.querySelectorAll('.guests__card-content').forEach(function (tabsBtn) {
          tabsBtn.classList.remove('active-tabs')
      });
      document.querySelector(`[data-target="${path}"]`).classList.add('active-tabs');
  });
});

document.querySelector('.select-form__input').addEventListener('click', function () {
  document.querySelector('.select-form__label').classList.toggle('active-select')
  document.querySelector('').classList.toggle('pause-active')
})
  
  let swiper = new Swiper('.swiper', {
    direction: 'horizontal',
    loop: true,
    rewind: true,
  
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

  a11y: {
    nextSlideMessage: 'Следующая карточка',
    prevSlideMessage: 'Предыдущая карточка',
  },
  
  breakpoints: {
  
    320: {
      slidesPerView: 'auto',
      spaceBetween: 20,
    },
  
    767: {
      slidesPerView: 2,
      spaceBetween: 30,
    },
  
    1280: {
      spaceBetween: 30,
      slidesPerView: 4,
    },
  },
  });

  document.querySelector('.header__search-btn').addEventListener('click', function () {
  document.querySelector('.header__search-form').classList.toggle('f1')
  document.querySelector('.header__search-btn').classList.toggle('none-display')
  document.querySelector('.header__top-nav').classList.toggle('none-display')
  });

  document.querySelector('.search-form__btn').addEventListener('click', function () {
  document.querySelector('.header__search-form').classList.remove('f1')
  document.querySelector('.header__search-btn').classList.remove('none-display')
  document.querySelector('.header__top-nav').classList.remove('none-display')
  });

  let live = document.querySelector('.header__live-streams');
  let btnLive = document.querySelector('.header__bottom-btn');
  let hdrBtm = document.querySelector('.header__bottom');

  btnLive.addEventListener('click', function () {
    live.classList.toggle('active__header-bottom');
    btnLive.classList.toggle('header__bottom-btn--active')
    hdrBtm.classList.toggle('header__bottom--active')  
  });

 //select

const element = document.querySelector('select');
const choices = new Choices(element, {
  searchEnabled: false,
  itemSelectText: '',
  shouldSort: false,
}); 

// validate form

new JustValidate('.about-us__form', {

  colorWrong: 'var(--color-red)',

  rules: {
    name: {
      required: true,
      minLength: 2,
      maxLength: 35
    },

    mail: {
      required: true,
      email: true,
    },

  },
  messages: {
    name: {
      required: 'Ошибка',
      minLength: 'Ошибка',
      maxLength: 'Ошибка'
    },

    mail: {
      required: 'Ошибка',
      email: 'Ошибка'
    },
  },
});

// podcasts more

const morePodcast = document.querySelector('.podcasts__btn');
const show = document.querySelectorAll('.hide');
let podcastShow = document.querySelectorAll('.hide-mb');

morePodcast.addEventListener('click', () => {
  show.forEach(el => { el.classList.add('hide--active')});
  podcastShow.forEach(el => {el.classList.add('hide--active')});
});

// input:focus

const inputs = document.querySelectorAll('.input-focus');

inputs.forEach(function(input) {
  input.addEventListener('keydown', function() {
    input.classList.add('remove-focus');
  });

  input.addEventListener('focus', function() {
    input.classList.remove('remove-focus');
  });
});

// tabindex (search-form)

let elementsAddTab = document.querySelectorAll(".search-tabindex");
let buttonOpenForm = document.getElementById("search-btn--click");
let searchInput = document.querySelector(".search-form__input");
let searchButton = document.querySelector(".search-form__btn");

searchInput.addEventListener("keypress", function () {
  searchButton.setAttribute("tabindex", -1)
});

let isTabIndexSet = false;

function toggleTabIndex() {
  if (isTabIndexSet) {
    let formElements = elementsAddTab;
    for (let f = 0; f < formElements.length; f++) {
      formElements[f].setAttribute("tabindex", -1);
    }
    isTabIndexSet = false;
  } else {
    let formElements = elementsAddTab;
    for (let f = 0; f < formElements.length; f++) {
      formElements[f].setAttribute("tabindex", 0);
    }
    isTabIndexSet = true;
  }
}

buttonOpenForm.addEventListener("click", toggleTabIndex);

