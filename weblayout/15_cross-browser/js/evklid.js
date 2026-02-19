const mySwiper = new Swiper('.swiper', {
    loop: true,

    // If we need pagination
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
    },
});

document.querySelectorAll('.steps-button').forEach(function (tabsBtn) {
    tabsBtn.addEventListener('click', function (e) {
        const path = e.currentTarget.dataset.path;
        document.querySelectorAll('.steps-button').forEach(function (btn) {
            btn.classList.remove('btn-1')
        });
        e.currentTarget.classList.add('btn-1');

        document.querySelectorAll('.steps__content__step').forEach(function (tabsBtn) {
            tabsBtn.classList.remove('steps__content__step--active')
        });
        document.querySelector(`[data-target="${path}"]`).classList.add('steps__content__step--active');
    });
});

$(function () {
    $(".faq-list").accordion({
        collapsible: true,
        active: false,
    });
});


window.addEventListener('DOMContentLoaded', function() {
    document.querySelector('.burger').addEventListener('click', function() {
    document.querySelector('.nav').classList.toggle('is-active')
    })

  document.querySelector('.nav__link-color').addEventListener('click', function () {
    document.querySelector('.nav').classList.remove('is-active')
  })

  document.querySelector('.menu-close').addEventListener('click', function () {
        document.querySelector('.nav').classList.remove('is-active')
    })

  document.querySelector('.button-search').addEventListener('click', function () {
      document.querySelector('.header__form').classList.toggle('f1')
    document.querySelector('.nav__item').classList.toggle('nav__plus')
    document.querySelector('.header__logo').classList.toggle('nav__plus')
    document.querySelector('.burger').classList.toggle('nav__plus')
    })

  document.querySelector('.form__btn__closed-search').addEventListener('click', function () {
    document.querySelector('.header__form').classList.remove('f1')
    document.querySelector('.button-search').classList.remove('header__search')
    document.querySelector('.nav__item').classList.remove('nav__plus')
    document.querySelector('.header__logo').classList.remove('nav__plus')
    document.querySelector('.burger').classList.remove('nav__plus')
  })

  document.querySelector('.button-search').addEventListener('click', function () {
    document.querySelector('.button-search').classList.toggle('header__search')
    })
})

