// 메뉴 · 스크롤 · 나타나기. 기준값 셋은 README에도 적는다.
const HEADER_COLOR_AT = 60;
const TOP_BUTTON_AT = 300;
const REVEAL_RATIO = 0.2;

const header = document.querySelector('.site-header');
const menu = document.querySelector('.menu');
const menuButton = document.querySelector('.menu-button');
const topButton = document.querySelector('.top-button');

// ☰ 메뉴
const renderMenu = () => {
  menu.classList.toggle('active', STATE.menuOpen);
  menuButton.setAttribute('aria-expanded', STATE.menuOpen);
  menuButton.textContent = STATE.menuOpen ? '✕' : '☰';
};

menuButton.addEventListener('click', () => {
  STATE.menuOpen = !STATE.menuOpen;
  renderMenu();
});

// 메뉴 안의 링크를 누르면 닫는다. 부드럽게 가는 일은 CSS의 scroll-behavior가 한다.
menu.addEventListener('click', (event) => {
  if (!event.target.matches('a')) return;
  STATE.menuOpen = false;
  renderMenu();
});

// 스크롤한 만큼에 따라 머리 색과 「맨 위로」 단추
const renderScroll = () => {
  header.classList.toggle('scrolled', STATE.scrollY >= HEADER_COLOR_AT);
  topButton.classList.toggle('visible', STATE.scrollY >= TOP_BUTTON_AT);
};

window.addEventListener('scroll', () => {
  STATE.scrollY = window.scrollY;
  renderScroll();
});

topButton.addEventListener('click', () => {
  window.scrollTo({ top: 0 });
});

// 나타나기: 20% 넘게 보이면 .waiting을 떼고, 그 요소는 그만 지켜본다.
const observer = new IntersectionObserver((entries) => {
  entries.forEach(({ isIntersecting, target }) => {
    if (!isIntersecting) return;
    target.classList.remove('waiting');
    observer.unobserve(target);
  });
}, { threshold: REVEAL_RATIO });

document.querySelectorAll('.reveal').forEach((element) => {
  element.classList.add('waiting');
  observer.observe(element);
});
