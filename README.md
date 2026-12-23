# 정효이의 웹 포트폴리오

**[홈페이지 바로가기](https://hyoee78.github.io/Mission-1---Web-portpolio/)** · [모바일 화면 시연](https://hyoee78.github.io/Mission-1---Web-portpolio/mobile-preview.html) · [GitHub 저장소](https://github.com/hyoee78/Mission-1---Web-portpolio)

[![정효이의 포트폴리오 데스크톱 첫 화면](screenshots/desktop-light.jpg)](https://hyoee78.github.io/Mission-1---Web-portpolio/)

## 1. 프로젝트 소개

코디세이 미션 1-1 「나를 소개하는 웹페이지 처음부터 만들기」를 위해 만든 반응형 포트폴리오입니다. 첫 화면에서 이름과 관심사를 소개하고, Projects에서 GitHub 학습 기록을 언어별로 살펴볼 수 있습니다. Contact에서 보내는 문의는 Formspree를 통해 이메일로 전달됩니다.

HTML5, CSS, JavaScript와 브라우저 내장 기능을 사용했습니다. 외부 UI 프레임워크는 사용하지 않았습니다. 코드 작성, 테스트, 일러스트 제작과 배포에 AI의 도움을 받았습니다.

## 2. 화면과 보너스 과제 증빙

위 이미지는 데스크톱 라이트 모드입니다. 아래 모바일 화면은 Chrome에서 실제 홈페이지를 390 × 844px 크기의 프레임으로 열어 캡처했습니다.

| 모바일 첫 화면 | 메뉴를 펼친 모습 |
| --- | --- |
| ![모바일 첫 화면](screenshots/mobile-view.jpg) | ![모바일 메뉴](screenshots/mobile-menu.jpg) |

![다크 모드로 전환한 데스크톱 화면](screenshots/desktop-dark.jpg)

| 선택 과제 | 시연 방법 | 확인 자료 |
| --- | --- | --- |
| 언어별 필터 | Projects에서 Python을 선택한 뒤 전체로 돌아갑니다. 선택에 따라 기존 배열을 필터링합니다. | [전체 6개](screenshots/live-projects.jpg) · [Python 프로젝트 2개](screenshots/live-python.jpg) |
| 타이핑 효과 | 맨 위에서 새로고침하면 약 3.5초 동안 인사말이 나타납니다. 동작 줄이기 설정 시 즉시 표시합니다. | [입력 중](screenshots/typing-step.jpg) · [완성](screenshots/desktop-light.jpg) |
| 실제 문의 전송 | 필수값과 이메일 형식을 검사한 뒤 Formspree에 전달합니다. 테스트 문의 접수와 수신함 도착을 확인했습니다. | [오류 안내](screenshots/field-errors.jpg) · [전송 성공](screenshots/contact-sent.jpg) · [테스트 접수 기록](screenshots/receipt-row.jpg) |
| 시스템 테마 | 직접 고른 테마를 우선합니다. ‘시스템 테마로 돌아가기’를 누른 뒤 기기 설정을 바꾸면 화면도 바뀝니다. | [라이트](screenshots/desktop-light.jpg) · [다크 및 자동 설정 복귀 버튼](screenshots/desktop-dark.jpg) |

## 3. 실행 방법과 파일 구조

저장소 폴더를 VS Code에서 열고 Live Server로 `index.html`을 실행합니다. Python이 설치된 환경에서는 저장소 최상위 폴더에서 `python3 -m http.server 8000`을 실행한 뒤 http://localhost:8000 에 접속해도 됩니다.

| 파일 | 역할 |
| --- | --- |
| [index.html](index.html) | 페이지 구조, 앵커, 문의 양식 |
| [css/style.css](css/style.css) | 색상 변수, 레이아웃, 반응형 메뉴 |
| [js/script.js](js/script.js) | 이벤트, API 조회, 필터, 테마, 문의 전송 |
| [images/hyoi.webp](images/hyoi.webp) | 프로필 일러스트 |
| [mobile-preview.html](mobile-preview.html) | 같은 페이지를 모바일 너비로 시연 |
| [screenshots](screenshots/) | 제출 화면과 동작 증빙 |

루트에 남아 있는 이전 버전의 스타일과 스크립트는 현재 홈페이지에서 불러오지 않습니다.

### Live Server로 자동 새로고침 확인하기

1. GitHub에서 **Code → Download ZIP**을 선택하고 압축을 풉니다.
2. VS Code의 **File → Open Folder**에서 index.html이 있는 폴더를 엽니다.
3. 확장 프로그램에서 Ritwick Dey의 **Live Server**를 설치합니다.
4. index.html을 우클릭해 **Open with Live Server**를 선택합니다. 제목을 잠시 바꿔 저장하고 브라우저에 자동 반영되는지 확인한 뒤 원래대로 되돌려 저장합니다.

### Live Server 실행 화면과 실시간 수정 실습

2026년 12월 23일, Mac에서 VS Code로 프로젝트 폴더를 열고 **Go Live**를 눌러 포트폴리오를 실행했습니다. 아래는 Firefox에서 로컬 주소 `http://127.0.0.1:5500`으로 접속한 첫 화면입니다.

![Firefox 주소창에 127.0.0.1:5500이 표시된 정효이 포트폴리오의 다크 모드 첫 화면](screenshots/live-server-local.webp)

**실습 결과** · `index.html`의 소개 문구를 수정하고 ⌘S로 저장하자 브라우저가 자동으로 새로고침되어 바뀐 문구가 나타났습니다.

## 4. 주요 섹션과 HTML 구조

| 영역 | 구성 |
| --- | --- |
| Header / Nav | 로고, 앵커 링크, 테마 전환, 모바일 메뉴 |
| Hero | 인사말, 프로젝트와 문의 CTA |
| About | 자기소개, 프로필 일러스트, My Life와 가치관 |
| Skills | 이번 과제의 학습 기술과 범위 |
| Projects | GitHub API로 조회된 공개 저장소를 동적 카드로 표시 |
| Contact | 이름, 이메일, 메시지 검증 및 Formspree 전송 |
| Footer | 저작권, GitHub 소셜 링크 |

`header`, `nav`, `main`, `section`, `article`, `footer`로 구조적 의미를 전달합니다. 저장소 카드는 각각 독립 콘텐츠이므로 `article`로 생성합니다. `alt`, `label for`와 `id`, `aria-expanded`, `aria-pressed`, `aria-live`, 키보드 포커스 스타일, 본문 바로가기 링크를 적용했습니다. 프로필에는 정효이 이름과 일러스트를 사용합니다. GitHub 계정명은 API와 실제 링크를 위해 유지합니다.

## 5. CSS 설계 및 반응형

- 디자인: 연보라 배경과 진보라 강조 요소, 다크 모드는 짙은 보라 계열로 구성.
- `:root`: 색상, 글꼴, 간격, 모서리, 그림자 등 변수 정의
- `[data-theme="dark"]`: 다크 모드 전용 변수 재정의
- Flexbox: 한 방향으로 로고와 네비게이션, 버튼 및 링크 정렬
- Grid: 프로젝트와 기술 카드를 행과 열로 배치. `repeat(auto-fit, minmax(min(100%, 230px), 1fr))`으로 좁은 화면에서도 카드 폭이 넘치지 않도록 구성
- 모바일 퍼스트: 기본은 단일 열과 햄버거 메뉴. 768px 이상 태블릿 및 일반 메뉴, 1024px 이상 데스크톱 여백 확장
- 버튼·카드의 hover, transition, box-shadow 적용
- `prefers-reduced-motion`: 접근성을 위해 불필요한 모션 최소화 (시스템 다크 모드 보너스와는 별개)
- 인라인 `style` 속성을 사용하지 않습니다.

About과 Projects는 주제가 달라 각각 section으로 묶고, 페이지 전체의 저작권과 외부 링크는 footer에 둡니다.

768px부터는 가로 메뉴를 펼칠 공간을 확보하고, 1024px부터는 여백을 늘려 긴 줄을 읽기 쉽게 합니다. 작은 화면에 필요한 규칙을 기본으로 두어 넓은 화면용 배치를 모바일에서 다시 덮어쓰는 일을 줄입니다. 한 줄 정렬에는 Flexbox가, 카드처럼 행과 열을 맞추는 데는 Grid가 적합합니다. 여러 요소가 같은 색상 변수를 참조하므로 테마별 변수만 바꿔도 일관된 색이 적용됩니다.

## 6. JavaScript / DOM / 이벤트

`querySelector`와 `querySelectorAll`로 DOM을 선택합니다. `addEventListener`를 사용하면 HTML에는 문서 구조를, JS에는 동작을 분리하여 관리할 수 있고, 인라인 `onclick`을 수정하지 않고도 이벤트를 변경하기 쉽습니다.

- `click`: 메뉴, 다크 모드, 맨 위로, API 재시도
- `scroll`: 스크롤 위치에 따른 헤더 스타일 및 맨 위로 버튼
- `input`: 필드의 검증 결과를 갱신
- `submit`: `preventDefault()`로 기본 이동을 막고 입력값을 검사
- `classList.add/remove/toggle`, `textContent`, `innerHTML`로 DOM 업데이트
- `const`, `let`, 화살표 함수, 템플릿 리터럴, 구조분해 할당 활용
- `map`: 저장소 → 카드 HTML / `filter`: 유효한 공개 저장소 선별 / `forEach`: 이벤트 등록 및 폼 입력 순회

### 언어 필터에 이벤트 위임을 사용한 이유

GitHub 응답에 따라 언어 버튼이 달라집니다. `renderProjects()`가 `replaceChildren()`으로 기존 버튼을 지워도 부모인 `#filters`는 남습니다. 그래서 부모에만 `addEventListener('click', …)`를 한 번 등록합니다. 자식의 클릭이 부모로 전달되는 이벤트 버블링을 이용해 `event.target.closest('button')`으로 누른 버튼을 찾습니다. 새 버튼마다 리스너를 다시 등록할 필요가 없고 처리 로직도 한 곳에서 관리할 수 있습니다.

Python을 선택하면 showLanguage()가 state.language를 갱신하고 해당 저장소만 골라 map(card)로 각각을 카드 HTML로 변환합니다. 전체 버튼의 값은 빈 문자열이므로 모든 카드를 다시 표시합니다.

## 7. 인터랙션 설정값

| 기능 | 설정 및 동작 |
| --- | --- |
| 햄버거 | 768px 미만에서만 버튼 표시. 768px 이상에서는 가로 메뉴 표시. `active` 토글, 링크 선택·Escape·브레이크포인트 변경 시 닫힘 |
| 부드러운 스크롤 | CSS `scroll-behavior: smooth`, 헤더 여백 보정 |
| 스크롤 탑 | 300px 이상 노출, 클릭하면 상단으로 이동 |
| 헤더 | 60px 이상 `scrolled` 클래스로 배경/그림자 변경 |
| 스크롤 애니메이션 | `IntersectionObserver` threshold 0.2, 한 번 나타난 요소는 관찰 해제 |
| 다크 모드 | `state.theme` 변경 → `data-theme` 갱신 → `localStorage`의 `portfolio-theme` 키에 저장 |

### 직접 확인하는 방법

- 767px에서 햄버거를 열고 링크 선택, Escape, 768px로 확대를 각각 시험합니다. 매번 메뉴가 닫히는지 확인합니다.
- 모션 줄이기를 끈 상태에서 천천히 스크롤해 섹션이 처음 나타날 때만 애니메이션이 실행되는지 확인합니다.
- 아래로 충분히 이동한 뒤 맨 위로 버튼을 눌러 첫 화면으로 돌아오는지 확인합니다.
- 직접 고른 테마가 저장되어 있으면 시스템 설정보다 우선합니다. 새로고침 후 선택이 유지되는지 확인하고, 시스템 테마로 돌아간 뒤 기기 설정을 바꿔 화면이 따라오는지 확인합니다.

## 8. GitHub API 및 비동기 처리

`fetch`와 `async/await`, `try/catch/finally`를 사용합니다. 요청 주소: `https://api.github.com/users/hyoee78/repos?sort=updated&per_page=100&page=1` (다음 페이지가 있으면 추가 조회). 공개 API이며 토큰을 소스에 넣지 않습니다. 10초 타임아웃을 두고 요청 제한 403/429 및 그 밖의 HTTP 오류를 처리합니다. 첫 로딩과 사용자 재시도 때만 API를 호출하며 다크 모드 전환 등에서 재호출하지 않습니다.

| 상태 | UI |
| --- | --- |
| Loading | 스피너, 로딩 안내, `aria-busy` |
| Success | 이름, 실제 설명, 언어, 별 수, 저장소 링크를 담은 카드 |
| Empty | 표시할 프로젝트가 없습니다. |
| Error | 프로젝트를 불러올 수 없습니다. + 오류 안내 + 다시 시도 + 저장된 목록 |

개인 공부용 빈 저장소는 카드와 필터 집계에서 제외합니다. 설명이 비어 있으면 미리 작성한 설명을 사용합니다. API 오류 시 안내와 재시도 버튼을 유지한 채 저장된 6개 프로젝트를 표시합니다. 이 목록에는 변동되는 별 수를 표시하지 않습니다. 사용자 입력 및 외부 데이터에서 HTML 삽입이 생기지 않도록 외부 문자열을 이스케이프하고, 저장소 링크는 GitHub 고정 도메인과 인코딩한 저장소 이름으로 생성합니다. 실제 공개 저장소를 조회하는 기능은 인터넷 연결과 계정 공개 상태에 의존합니다.

## 9. Contact 폼 UX

필수값은 공백을 제거한 후 검증합니다. 이메일은 브라우저의 type 검증과 정규식을 사용합니다. 오류 메시지는 각 입력 필드 바로 아래 나타나며 첫 오류 필드로 포커스합니다. 입력할 때 오류 상태를 갱신합니다. 검증을 통과하면 FormData로 이름, 이메일, 메시지를 구성하고 fetch로 Formspree에 POST 요청을 보냅니다. 전송 중에는 중복 제출을 막습니다. 접수 성공 시에만 폼을 초기화하고, 오류가 나면 입력값을 유지합니다. 이메일 도착 여부는 수신함에서 별도로 확인합니다.

## 10. 이벤트 → 상태 → DOM 업데이트

테마, 프로젝트 목록, 선택 언어와 입력 오류를 state에 모으면 어떤 값으로 화면을 그렸는지 추적하기 쉽습니다.

| 사용자 동작 / 이벤트 | 상태 변화 | 렌더링 |
| --- | --- | --- |
| 테마 버튼 클릭 | `state.theme` light ↔ dark | `renderTheme()` → `data-theme`, 버튼 아이콘 및 ARIA 속성 → CSS 변수 전환 |
| 페이지 로드 / 재시도 | `state.projects.status` loading → success/empty/error | `renderProjects()` → 스피너/카드/빈 안내/오류 버튼 |
| 폼 입력 / 제출 | `state.errors[field.id]` 변경 | `renderField()` → 오류 문구 및 `aria-invalid` 변경 |
| 메뉴 클릭 | `active` 클래스 토글 | 메뉴 보임/숨김 + ARIA 상태 동기화 |

## 11. 제출 전 확인 기록

- Chrome의 데스크톱 화면에서 가로 메뉴, 테마 전환과 새로고침 후 유지, 자동 설정 복귀, 섹션 이동, 맨 위로 이동, 폼 오류 메시지를 확인했습니다.
- 모바일 미리보기에서 메뉴 열기, Escape로 닫기, 링크를 선택한 뒤 닫기를 확인했습니다.
- GitHub API의 실시간 응답에서 프로젝트 6개의 설명이 저장소와 일치하는지 확인했습니다. Python을 선택하면 Mission-2와 Mission-3이 표시됩니다. 요청 제한이 발생했을 때도 [저장된 목록으로 필터를 사용할 수 있었습니다](screenshots/python-result.jpg). API 로딩, 성공, 빈 배열, 요청 제한, 재시도와 제외 규칙은 모의 응답으로도 점검했습니다.
- 인사말은 `setInterval()`로 글자를 차례대로 표시하고 마지막 글자에서 `clearInterval()`로 종료합니다. 글자 자리를 미리 확보해 아래 버튼이 밀리지 않습니다.

## 12. 구현하며 배운 점

메뉴의 표시 조건은 CSS에서 정하고, JavaScript에서는 사용자가 열고 닫은 상태를 관리했습니다. 화면 너비가 768px 경계를 넘을 때 메뉴를 닫아 모바일로 돌아왔을 때 이전 상태가 남는 문제를 막았습니다. 프로젝트 목록은 API 요청과 카드 표시를 분리해 필터를 바꿀 때 네트워크 요청을 반복하지 않습니다.
