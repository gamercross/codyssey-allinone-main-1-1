# 나를 소개하는 한 페이지

코디세이 올인원 본과정 1-1 · 웹 기초 포트폴리오.

라이브러리 없이 HTML · CSS · JavaScript만으로 만든 소개 페이지예요. 누르거나 치면 → 값이 바뀌고 → 화면이 다시 그려져요.

- 배포 주소: https://gamercross.github.io/codyssey-allinone-main-1-1/
- 쓴 것: HTML, CSS, JavaScript(브라우저에 든 기능만), GitHub REST API, GitHub Pages
- 내 컴퓨터에서 보기: VS Code에서 이 폴더를 열고 Live Server로 `index.html`

## 우리가 만든 것

| 이름 | 무엇 |
|---|---|
| [오름길](https://oreum-gil.oreum-gil.workers.dev) | 캐릭터 이름을 넣으면 한 시즌의 성장을 산길 한 장으로 보여 주는 사이트 |
| [포트폴리오](https://gamercross.github.io/) | 지금까지 만든 작품과 걸어온 길 |
| [archi-board](https://gamercross.github.io/archi-board/) | 코드와 문서를 읽어 구조를 그림 한 장으로 그리는 보드 |
| [Floe](https://github.com/gamercross/Final-Proj) | 다섯 명이 함께 만든, 바이브 코딩을 끝까지 돕는 데스크톱 앱(팀장) |
| [knowledge-engine](https://github.com/gamercross/knowledge-engine) | 기록을 정보 → 지식으로 정리하는 Claude Code 스킬 모음 |
| [Codyssey 기록](https://github.com/gamercross/codyssey) | 코디세이 과정에서 만든 저장소를 차례로 잇는 곳 |
| [LinkedIn](https://www.linkedin.com/in/leejaeyeub) | 경력 한 장 |
| [GitHub](https://github.com/gamercross) | 공개 저장소 전부 |

## 폴더

| 자리 | 맡은 일 |
|---|---|
| `index.html` | 글과 뼈대 |
| `css/style.css` · `css/parts.css` | 색 변수 · 큰 자리 / 단추 · 카드 · 폼 |
| `js/state.js` | 화면이 기억하는 값 전부 |
| `js/theme.js` · `page.js` · `projects.js` · `form.js` | 다크 모드 / 메뉴 · 스크롤 / GitHub 카드 / 문의 폼 |
| `images/` | 그림과 스크린샷 |

## 이벤트 → 상태 → 화면

| 흐름 | 이벤트 | 바뀌는 값 | 다시 그리는 함수 |
|---|---|---|---|
| 다크 모드 | 단추 누름 | `STATE.theme` | `renderTheme` |
| 프로젝트 | 열기 · 다시 시도 | `STATE.projects.status` · `list` | `renderProjects` |
| 문의 폼 | 치기 · 보내기 | `STATE.form` | `renderForm` |
| 언어 고르기 | 단추 누름 | `STATE.projects.language` | `renderProjects` |

## 기준값

| 무엇 | 값 | 자리 |
|---|---|---|
| 머리 색이 바뀌는 스크롤 | 60px | `js/page.js`의 `HEADER_COLOR_AT` |
| 「맨 위로」가 나오는 스크롤 | 300px | `js/page.js`의 `TOP_BUTTON_AT` |
| 나타나기(threshold) | 0.2 | `js/page.js`의 `REVEAL_RATIO` |

## 스크린샷

| 데스크톱 (1440) | 모바일 (390) | 다크 모드 (1440) |
|---|---|---|
| ![데스크톱 화면](images/screenshot-1440.png) | ![모바일 화면](images/screenshot-390.png) | ![다크 모드 화면](images/screenshot-1440-dark.png) |

## 배운 것

화면은 값을 비추는 거울이라는 걸 배웠어요. 단추를 누르면 값(STATE)만 바꾸고, 화면은 그 값대로 다시 그리게 나누니까 어디가 틀렸는지 찾기가 쉬워졌어요. fetch는 404가 와도 실패로 치지 않아서, 응답을 직접 보고 실패로 보내야 한다는 것도 이번에 알았어요.
