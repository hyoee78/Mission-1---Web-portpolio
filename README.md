# hyoee78 | Learning Portfolio

코디세이 미션 1-1 「나를 소개하는 웹페이지 처음부터 만들기」를 위해 HTML, CSS, JavaScript로 제작한 반응형 포트폴리오입니다.

[배포 사이트](https://hyoee78.github.io/Mission-1---Web-portpolio/) · [GitHub 저장소](https://github.com/hyoee78/Mission-1---Web-portpolio) · [프로필](https://github.com/hyoee78)

## 1. 프로젝트 소개

학습 과정과 사용 기술을 소개하고 GitHub 공개 저장소를 실시간으로 불러옵니다. 코드 작성과 테스트, 배포에 AI의 도움을 받았습니다.

## 2. 화면 스크린샷

### 데스크톱
![배포 사이트 첫 화면](screenshots/desktop.jpg)

### 다크 모드
![배포 사이트 다크 모드](screenshots/dark.jpg)

### 모바일
390px 너비로 오프라인에서 렌더링한 화면입니다. 프로젝트 영역은 API 연결 실패 시의 재시도 화면을 보여 줍니다.

<img src="screenshots/mobile.png" width="390" alt="모바일 전체 화면">

## 3. 개발 환경과 파일 구조

외부 프레임워크 없이 HTML5, CSS3, ES6+ JavaScript와 브라우저 Web API를 사용합니다. 로컬에서 실행하려면 저장소 루트에서 python3 -m http.server 8000 명령을 실행한 후 http://localhost:8000/ 을 엽니다.

- index.html — 페이지 구조
- css/style.css — 화면 크기별 스타일과 테마
- js/script.js — 이벤트, 상태 관리, 데이터 조회
- images/profile.svg — 프로필 이미지
- screenshots/ — 화면 예시

## 4. 주요 섹션과 HTML 구조

| 영역 | 구성 |
| --- | --- |
| Header / Nav | 로고, 앵커 링크, 테마 전환, 모바일 메뉴 |
| Hero | 인사말, 프로젝트와 문의 CTA |
| About | GitHub 사용자명을 이용한 소개, 직접 만든 모노그램 SVG |
| Skills | 이번 과제의 학습 기술과 범위 |
| Projects | GitHub API로 조회된 공개 저장소를 동적 카드로 표시 |
| Contact | 이름, 이메일, 메시지의 입력 검증 |
| Footer | 저작권, GitHub 소셜 링크 |

`header`, `nav`, `main`, `section`, `article`, `footer`로 구조적 의미를 전달합니다. 저장소 카드는 각각 독립 콘텐츠이므로 `article`로 생성합니다. `alt`, `label for`와 `id`, `aria-expanded`, `aria-pressed`, `aria-live`, 키보드 포커스 스타일, 본문 바로가기 링크를 적용했습니다. 공개 프로필에는 GitHub 아이디와 모노그램을 사용했습니다.

## 5. CSS 설계 및 반응형

- `:root`: 색상, 글꼴, 간격, 모서리, 그림자 등 변수 정의
- `[data-theme="dark"]`: 다크 모드 전용 변수 재정의
- Flexbox: 한 방향으로 로고와 네비게이션, 버튼 및 링크 정렬
- Grid: 프로젝트와 기술 카드를 행과 열로 배치. `repeat(auto-fit, minmax(min(100%, 230px), 1fr))`으로 좁은 화면에서도 카드 폭이 넘치지 않도록 구성
- 모바일 퍼스트: 기본은 단일 열과 햄버거 메뉴. 768px 이상 태블릿 및 일반 메뉴, 1024px 이상 데스크톱 여백 확장
- 버튼·카드의 hover, transition, box-shadow 적용
- `prefers-reduced-motion`: 접근성을 위해 불필요한 모션 최소화 (시스템 다크 모드 보너스와는 별개)
- 인라인 `style` 속성을 사용하지 않습니다.

## 6. JavaScript / DOM / 이벤트

`querySelector`와 `querySelectorAll`로 DOM을 선택합니다. `addEventListener`를 사용하면 HTML에는 문서 구조를, JS에는 동작을 분리하여 관리할 수 있고, 인라인 `onclick`을 수정하지 않고도 이벤트를 변경하기 쉽습니다.

- `click`: 메뉴, 다크 모드, 맨 위로, API 재시도
- `scroll`: 스크롤 위치에 따른 헤더 스타일 및 맨 위로 버튼
- `input`: 필드의 검증 결과를 갱신
- `submit`: `preventDefault()`로 실제 제출을 차단하고 검사 결과 표시
- `classList.add/remove/toggle`, `textContent`, `innerHTML`로 DOM 업데이트
- `const`, `let`, 화살표 함수, 템플릿 리터럴, 구조분해 할당 활용
- `map`: 저장소 → 카드 HTML / `filter`: 유효한 공개 저장소 선별 / `forEach`: 이벤트 등록 및 폼 입력 순회

## 7. 인터랙션 설정값

| 기능 | 설정 및 동작 |
| --- | --- |
| 햄버거 | 768px 미만, `active` 토글, 링크 선택·Escape·브레이크포인트 변경 시 닫힘 |
| 부드러운 스크롤 | CSS `scroll-behavior: smooth`, 헤더 여백 보정 |
| 스크롤 탑 | 300px 이상 노출, 클릭하면 상단으로 이동 |
| 헤더 | 60px 이상 `scrolled` 클래스로 배경/그림자 변경 |
| 스크롤 애니메이션 | `IntersectionObserver` threshold 0.2, 한 번 나타난 요소는 관찰 해제 |
| 다크 모드 | `state.theme` 변경 → `data-theme` 갱신 → `localStorage`의 `portfolio-theme` 키에 저장 |

## 8. GitHub API 및 비동기 처리

`fetch`와 `async/await`, `try/catch/finally`를 사용합니다. 요청 주소: `https://api.github.com/users/hyoee78/repos?sort=updated&per_page=100&page=1` (다음 페이지가 있으면 추가 조회). 공개 API이며 토큰을 소스에 넣지 않습니다. 10초 타임아웃을 두고 요청 제한 403/429 및 그 밖의 HTTP 오류를 처리합니다. 첫 로딩과 사용자 재시도 때만 API를 호출하며 다크 모드 전환 등에서 재호출하지 않습니다.

| 상태 | UI |
| --- | --- |
| Loading | 스피너, 로딩 안내, `aria-busy` |
| Success | 이름, 실제 설명, 언어, 별 수, 저장소 링크를 담은 카드 |
| Empty | 표시할 프로젝트가 없습니다. |
| Error | 프로젝트를 불러올 수 없습니다. + 오류 안내 + 다시 시도 |

API의 설명이 없을 때는 설명 미등록이라고 표시합니다. 사용자 입력 및 외부 데이터에서 HTML 삽입이 생기지 않도록 외부 문자열을 이스케이프하고, 저장소 링크는 GitHub 고정 도메인과 인코딩한 저장소 이름으로 생성합니다. 실제 공개 저장소를 조회하는 기능은 인터넷 연결과 계정 공개 상태에 의존합니다.

## 9. Contact 폼 UX

필수값은 공백을 제거한 후 검증합니다. 이메일은 브라우저의 type 검증과 정규식을 사용합니다. 오류 메시지는 각 입력 필드 바로 아래 나타나며 첫 오류 필드로 포커스합니다. 입력할 때 오류 상태를 갱신합니다. 정상 제출 시 폼을 초기화하고 성공 메시지를 표시합니다. 실제 문의 전송 및 개인정보 저장은 하지 않습니다. Formspree/EmailJS는 선택 과제이므로 미구현입니다.

## 10. 이벤트 → 상태 → DOM 업데이트

| 사용자 동작 / 이벤트 | 상태 변화 | 렌더링 |
| --- | --- | --- |
| 테마 버튼 클릭 | `state.theme` light ↔ dark | `renderTheme()` → `data-theme`, 버튼 아이콘 및 ARIA 속성 → CSS 변수 전환 |
| 페이지 로드 / 재시도 | `state.projects.status` loading → success/empty/error | `renderProjects()` → 스피너/카드/빈 안내/오류 버튼 |
| 폼 입력 / 제출 | `state.errors[field.id]` 변경 | `renderField()` → 오류 문구 및 `aria-invalid` 변경 |
| 메뉴 클릭 | `active` 클래스 토글 | 메뉴 보임/숨김 + ARIA 상태 동기화 |

## 11. 검증 결과

- 배포 사이트에서 GitHub API가 공개 저장소 7개를 반환했습니다. 저장소 수는 계정 상태에 따라 달라집니다.
- 다크 모드 전환 후 새로고침해도 설정이 유지되고 라이트 모드로 복귀합니다.
- 빈 입력과 잘못된 이메일은 오류가 표시됩니다. 유효한 값을 입력하면 폼이 초기화되고 성공 문구가 나타납니다.
- 맨 위로 이동 버튼으로 스크롤 위치가 0으로 돌아옵니다.
- 모바일 레이아웃과 API 오류 처리는 기존 오프라인 테스트 기준입니다.
