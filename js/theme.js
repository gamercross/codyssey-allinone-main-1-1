// 흐름 1: 단추 누름 → STATE.theme → 화면 전체 색
const themeButton = document.querySelector('.theme-button');

const renderTheme = () => {
  document.documentElement.dataset.theme = STATE.theme;
  themeButton.textContent = STATE.theme === 'dark' ? '밝게' : '어둡게';
};

themeButton.addEventListener('click', () => {
  STATE.theme = STATE.theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem('theme', STATE.theme);
  renderTheme();
});

// 처음 열 때: 전에 고른 것이 있으면 그것, 없으면 컴퓨터 설정을 따른다.
const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
STATE.theme = localStorage.getItem('theme') ?? systemTheme;
renderTheme();
