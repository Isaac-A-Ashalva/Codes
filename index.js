const sun = document.querySelector('.fa-sun');
const moon = document.querySelector('.fa-moon');
const body = document.querySelector('body');

sun.addEventListener('click', (e) => {
  body.classList.toggle('light-mode');
  sun.classList.toggle('show');
  moon.classList.toggle('show');
})
moon.addEventListener('click', (e) => {
  body.classList.toggle('light-mode');
  sun.classList.toggle('show');
  moon.classList.toggle('show');
})











