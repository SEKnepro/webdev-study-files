window.addEventListener('DOMContentLoaded', function () {
  document.querySelector('.header__burger').addEventListener('click', function () {
    document.querySelector('.nav').classList.toggle('nav__list--active')
    document.querySelector('body').classList.toggle('stop__scroll')
  })

  document.querySelector('.nav__link-color').addEventListener('click', function () {
    document.querySelector('.nav').classList.remove('nav__list--active')
    document.querySelector('body').classList.remove('stop__scroll')
  })

  document.querySelector('.nav__close').addEventListener('click', function () {
    document.querySelector('.nav').classList.remove('nav__list--active')
    document.querySelector('body').classList.remove('stop__scroll')
  })
})
