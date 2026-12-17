// 흐름 2: GitHub에 물어봄 → STATE.projects → 카드 · 기다림 · 실패 · 없음
// 흐름 4: 언어 단추 누름 → STATE.projects.language → 카드 목록
const API_URL = 'https://api.github.com/users/gamercross/repos?sort=updated&per_page=100';
const MAX_CARDS = 9;

const filterBox = document.querySelector('.filters');
const statusBox = document.querySelector('.project-status');
const listBox = document.querySelector('.project-list');

const STATUS_HTML = {
  loading: '<p class="spinner">불러오는 중...</p>',
  error: '<p>프로젝트를 불러올 수 없습니다</p><button class="button retry" type="button">다시 시도</button>',
  empty: '<p>표시할 프로젝트가 없습니다</p>',
  success: '',
};

// 바깥에서 온 글이 태그로 읽히지 않게 바꾼다.
const safe = (text) => text
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('"', '&quot;');

const cardHtml = ({ name, description, language, html_url, stargazers_count }) => `
  <article class="card">
    <h3><a href="${safe(html_url)}">${safe(name)}</a></h3>
    <p>${safe(description)}</p>
    <p>${safe(language ?? '문서')} · 별 ${stargazers_count}</p>
  </article>`;

const renderProjects = () => {
  const { status, list, language } = STATE.projects;
  const chosen = list.filter((repo) => language === '전체' || repo.language === language);
  statusBox.innerHTML = STATUS_HTML[status];
  listBox.innerHTML = chosen.slice(0, MAX_CARDS).map(cardHtml).join('');
  filterBox.querySelectorAll('button').forEach((button) => {
    button.setAttribute('aria-pressed', button.textContent === language);
  });
};

// 받은 목록에 있는 언어만 단추로 만든다. Set은 겹치는 것을 하나로 줄인다.
const makeFilterButtons = () => {
  const languages = STATE.projects.list.map((repo) => repo.language).filter(Boolean);
  const names = languages.length ? ['전체', ...new Set(languages)] : [];
  filterBox.innerHTML = names.map((name) => `<button type="button">${safe(name)}</button>`).join('');
};

const loadProjects = async () => {
  STATE.projects = { status: 'loading', list: [], language: '전체' };
  renderProjects();

  try {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error(`GitHub 응답 ${response.status}`); // 403 · 404도 실패로
    const repos = await response.json();
    STATE.projects.list = repos.filter((repo) => !repo.fork && repo.description);
    STATE.projects.status = STATE.projects.list.length ? 'success' : 'empty';
  } catch (error) {
    console.warn(error.message);
    STATE.projects.status = 'error';
  }

  makeFilterButtons();
  renderProjects();
};

filterBox.addEventListener('click', (event) => {
  if (!event.target.matches('button')) return;
  STATE.projects.language = event.target.textContent;
  renderProjects();
});

statusBox.addEventListener('click', (event) => {
  if (event.target.matches('.retry')) loadProjects();
});

loadProjects();
