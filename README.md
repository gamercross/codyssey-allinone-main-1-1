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
| [knowledge-engine](https://gamercross.github.io/work/knowledge-engine/) | 기록을 정보 → 지식으로 정리하는 Claude Code 스킬 모음 |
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

## 이렇게 짠 까닭

### 자리마다 뜻이 맞는 태그를 고른다 (시맨틱 태그)

기준은 하나예요. **「이 자리가 무엇을 하는 곳인가」에 맞는 이름의 태그가 있으면 그것을 쓰고, 뜻 없이 묶기만 할 때 `div`를 써요.**

| 태그 | 이 페이지에서 맡은 일 | 고른 까닭 |
|---|---|---|
| `header` | 로고 · 메뉴 · 다크 모드 단추가 든 맨 위 띠 | 본문에 앞서 나오는 사이트 안내라서 |
| `nav` | `header` 안의 메뉴 묶음 | 페이지 안을 옮겨 다니는 주요 링크라서. 푸터의 바깥 링크 셋은 주요 메뉴가 아니라 `ul`로만 |
| `main` | 첫 화면부터 「우리가 만든 것」까지 | 이 페이지의 본론이라서. 한 페이지에 하나만 |
| `section` | 첫 화면 · 소개 · 기술 · 프로젝트 · 문의 · 만든 것, 여섯 덩어리 | 주제가 하나씩이고 저마다 제목(`h1` · `h2`)이 있어서 |
| `article` | GitHub에서 받아 온 프로젝트 카드 하나 (`js/projects.js`) | 카드 하나만 떼어 놓아도 이름 · 설명 · 언어가 다 있어서 |
| `footer` | 저작권 줄과 바깥 링크가 든 맨 아래 | 본문이 끝난 뒤의 사이트 정보라서 |

- **`section`과 `article`은 이렇게 갈랐어요.** 따로 떼면 뜻이 끊기는 덩어리는 `section`, 떼어 놓아도 혼자 읽히는 것은 `article`이에요.
- **`div`는 두 곳에만 써요.** 첫 화면의 단추 두 개를 나란히 놓는 `hero-buttons` 같은 묶음과, JS가 카드를 채워 넣는 `project-list` 같은 빈 상자예요.
- **좋은 점:** 화면을 소리로 듣는 사람이 메뉴나 본문으로 바로 건너뛸 수 있고, 코드를 읽는 사람도 태그 이름만 보고 자리를 알 수 있어요.

### 동작은 HTML이 아니라 JS에서 건다 (`addEventListener`)

HTML 안에 `onclick="…"`을 쓴 곳은 없어요. 이벤트 9곳을 모두 `js/`에서 걸어요.

- **고칠 곳이 한쪽에 모여요.** HTML은 뼈대만, JS는 동작만 맡아요. 단추가 이상하면 `js/`만, 글이 이상하면 `index.html`만 열면 돼요.
- **한 요소에 일을 여러 개 걸 수 있어요.** `onclick`은 자리가 하나라 나중에 넣은 것이 앞의 것을 지워요. `addEventListener`는 둘 다 돌아서, 기능을 더해도 있던 것이 안 깨져요.
- **바깥 상자에 한 번만 걸 수 있어요.** 메뉴(`js/page.js`)는 링크마다 걸지 않고 `.menu` 하나에 걸었어요. 링크가 늘어도 JS는 그대로예요. 언어 단추(`js/projects.js`)도 다시 그려질 때마다 새로 걸 필요가 없어요.

### 좁은 화면부터 짠다 (모바일 우선)

기본 규칙이 휴대폰 화면이고, `@media (min-width: …)` 세 묶음이 넓은 화면에 더해요. `max-width`는 쓰지 않았어요.

- **휴대폰이 할 일이 적어요.** 휴대폰에는 기본 규칙만 걸리고 `@media` 세 묶음은 걸리지 않아요. 넓은 화면부터 짰다면 휴대폰이 넓은 화면 규칙을 먼저 받고, 그걸 되돌리는 규칙까지 덮어써야 해요. 대체로 더 느린 기기가 일을 더 하게 되는 셈이에요.
- **가벼운 쪽이 기본이 돼요.** 좁은 화면에 꼭 필요한 것부터 넣어서 큰 사진과 라이브러리 없이 시작했어요. 이 페이지의 HTML · CSS · JS · 그림은 다 합쳐 약 21KB예요(압축 전, 스크린샷 빼고).
- **규칙이 짧아요.** 한 줄로 쌓는 것이 가장 단순해서, 넓어질 때 칸과 여백만 더하면 돼요.

CSS 파일은 어느 화면에서나 통째로 받아요. 그래서 모바일 우선이 줄이는 것은 받는 양이 아니라 덮어쓰는 규칙이고, 받는 양은 파일을 가볍게 둬서 줄였어요.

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
