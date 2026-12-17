// 화면이 기억해야 하는 것은 모두 여기 한 곳에 있다.
// 다른 파일은 「이벤트 → STATE를 바꿈 → render…()로 다시 그림」 차례를 지킨다.
const STATE = {
  theme: 'light',
  menuOpen: false,
  scrollY: 0,
  projects: { status: 'loading', list: [], language: '전체' },
  form: { errors: { name: '', email: '', message: '' }, sent: false },
};
