let prevScrollPos = window.pageYOffset;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
  const currentScrollPos = window.pageYOffset;

  if (currentScrollPos > prevScrollPos) {
    navbar.classList.add('hide');
  } else {
    navbar.classList.remove('hide');
  }

  prevScrollPos = currentScrollPos;
});

const reveals = document.querySelectorAll('.reveal');

function revealOnScroll() {
  for (let i = 0; i < reveals.length; i++) {
    const windowHeight = window.innerHeight;
    const elementTop = reveals[i].getBoundingClientRect().top;
    const elementVisible = 150;

    if (elementTop < windowHeight - elementVisible) {
      reveals[i].classList.add('active');
    }
  }
}

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

const langBtn = document.getElementById('langToggle');
let isEnglish = false;

langBtn.addEventListener('click', () => {
  isEnglish = !isEnglish;
  
  if (isEnglish) {
    langBtn.textContent = 'SR';

    document.querySelector('#about h2').textContent = 'ABOUT US';
    document.querySelector('#about p').textContent =
      'We are a creative agency combining strategy, design and technology to create unforgettable experiences for your clients.';

    document.querySelector('#services h2').textContent = 'WHAT WE DO';
    document.querySelector('#team h2').textContent = 'OUR TEAM';
    document.querySelector('#clients h2').textContent = 'OUR CLIENTS';
    document.querySelector('#contact h2').textContent = 'CONTACT';

    const contactPs = document.querySelectorAll('#contact p');
    if (contactPs.length >= 3) {
      contactPs[0].textContent = 'Email: sbdsjjs@gmail.com';
      contactPs[1].textContent = 'Phone: +381 69 8126398';
      contactPs[2].textContent = 'Address: Berislava Berića 8, Novi Sad 21000';
    }

  } else {
    langBtn.textContent = 'EN';

    document.querySelector('#about h2').textContent = 'O NAMA';
    document.querySelector('#about p').textContent =
      'Mi smo kreativna agencija koja spaja strategiju, dizajn i tehnologiju kako bismo stvorili nezaboravna iskustva za vaše klijente.';

    document.querySelector('#services h2').textContent = 'ŠTA RADIMO';
    document.querySelector('#team h2').textContent = 'NAŠ TIM';
    document.querySelector('#clients h2').textContent = 'NAŠI KLIJENTI';
    document.querySelector('#contact h2').textContent = 'KONTAKT';

    const contactPs = document.querySelectorAll('#contact p');
    if (contactPs.length >= 3) {
      contactPs[0].textContent = 'Email: sbdsjjs@gmail.com';
      contactPs[1].textContent = 'Tel: +381 69 8126398';
      contactPs[2].textContent = 'Adresa: Berislava Berića 8, Novi Sad 21000';
    }
  }
});

document.addEventListener('DOMContentLoaded', () => {
  const links = document.querySelectorAll('.nav-links a, .logo-link');

  links.forEach(link => {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      if (!targetId) return;

      if (targetId === '#' || targetId === '#hero') {
        window.scrollTo({
          top: 0,
          behavior: 'smooth'
        });
        return;
      }

      const targetSection = document.querySelector(targetId);
      if (targetSection) {
        const targetPosition = targetSection.offsetTop - 70;
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
});