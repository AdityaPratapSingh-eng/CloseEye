(function (){
    const ham = document.querySelector('.hamburger');
    const nav = document.querySelector('nav');
    if(ham && nav) ham.addEventListener('click', () => nav.classList.toggle('open'));
  })();