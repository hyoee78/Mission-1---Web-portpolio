# 정효이 | Learning Portfolio

## [홈페이지 바로가기 ↗](https://hyoee78.github.io/Mission-1---Web-portpolio/)

[![정효이 라벤더 포트폴리오 첫 화면](home-preview.jpg)](https://hyoee78.github.io/Mission-1---Web-portpolio/)

[포트폴리오 열기](https://hyoee78.github.io/Mission-1---Web-portpolio/) · [GitHub 프로필](https://github.com/hyoee78)

## 보너스 기능 시연

- Projects에서 언어를 클릭하면 GitHub 응답을 다시 요청하지 않고 `filter()`로 해당 언어만 골라 카드와 개수를 갱신합니다. ‘전체’로 복귀할 수 있습니다.
- 첫 화면 인사말 전체가 3.5초 동안 약 0.27초마다 한 글자씩 나타납니다. 마지막 글자에서 `clearInterval()`로 멈춥니다. 동작 줄이기 설정 시 즉시 표시합니다.
- 직접 고른 테마가 없으면 `prefers-color-scheme`을 따라 시스템 변경을 반영합니다. 수동 선택은 저장되며 ‘시스템 테마로 돌아가기’로 자동 감지를 복원합니다.
- 문의 폼 동작은 9절에서 확인할 수 있습니다.

## 1. 프로젝트 소개

코디세이 미션 1-1에서 만든 반응형 웹페이지입니다. 라벤더 테마에 자기소개, AI 분야에서 일하고 싶은 꿈, 취미와 가치관을 담았습니다. 코드 작성과 일러스트 제작에 AI를 활용했습니다.

## 2. 화면 기록

[이전 버전의 데스크톱](screenshots/desktop.jpg) · [모바일](screenshots/mobile.png) · [다크 모드](screenshots/dark.jpg)

## 3. 개발 환경과 파일 구조

저장소 최상위 폴더에서 `python3 -m http.server 8000`을 실행하고 http://localhost:8000 에 접속합니다.

- `index.html` — 페이지 구조
- `lavender.css` — 라벤더 테마와 반응형 레이아웃
- `portfolio.js` — 메뉴, 테마 전환, 프로젝트 조회, 폼 검증
- `hyoi.webp` — 프로필 일러스트

이전 버전의 css, js, images 폴더는 보존했습니다.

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

## 6. JavaScript / DOM / 이벤트

`querySelector`와 `querySelectorAll`로 DOM을 선택합니다. `addEventListener`를 사용하면 HTML에는 문서 구조를, JS에는 동작을 분리하여 관리할 수 있고, 인라인 `onclick`을 수정하지 않고도 이벤트를 변경하기 쉽습니다.

- `click`: 메뉴, 다크 모드, 맨 위로, API 재시도
- `scroll`: 스크롤 위치에 따른 헤더 스타일 및 맨 위로 버튼
- `input`: 필드의 검증 결과를 갱신
- `submit`: `preventDefault()`로 기본 이동을 막고 입력값을 검사
- `classList.add/remove/toggle`, `textContent`, `innerHTML`로 DOM 업데이트
- `const`, `let`, 화살표 함수, 템플릿 리터럴, 구조분해 할당 활용
- `map`: 저장소 → 카드 HTML / `filter`: 유효한 공개 저장소 선별 / `forEach`: 이벤트 등록 및 폼 입력 순회

## 7. 인터랙션 설정값

| 기능 | 설정 및 동작 |
| --- | --- |
| 햄버거 | 768px 미만에서만 버튼 표시. 768px 이상에서는 가로 메뉴 표시. `active` 토글, 링크 선택·Escape·브레이크포인트 변경 시 닫힘 |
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

필수값은 공백을 제거한 후 검증합니다. 이메일은 브라우저의 type 검증과 정규식을 사용합니다. 오류 메시지는 각 입력 필드 바로 아래 나타나며 첫 오류 필드로 포커스합니다. 입력할 때 오류 상태를 갱신합니다. 검증을 통과하면 FormData로 이름, 이메일, 메시지를 구성하고 fetch로 Formspree에 POST 요청을 보냅니다. 전송 중에는 중복 제출을 막습니다. 접수 성공 시에만 폼을 초기화하고, 오류가 나면 입력값을 유지합니다. 이메일 도착 여부는 수신함에서 별도로 확인합니다.

## 10. 이벤트 → 상태 → DOM 업데이트

| 사용자 동작 / 이벤트 | 상태 변화 | 렌더링 |
| --- | --- | --- |
| 테마 버튼 클릭 | `state.theme` light ↔ dark | `renderTheme()` → `data-theme`, 버튼 아이콘 및 ARIA 속성 → CSS 변수 전환 |
| 페이지 로드 / 재시도 | `state.projects.status` loading → success/empty/error | `renderProjects()` → 스피너/카드/빈 안내/오류 버튼 |
| 폼 입력 / 제출 | `state.errors[field.id]` 변경 | `renderField()` → 오류 문구 및 `aria-invalid` 변경 |
| 메뉴 클릭 | `active` 클래스 토글 | 메뉴 보임/숨김 + ARIA 상태 동기화 |

## 14. 학습 정리

이 프로젝트는 시맨틱 마크업, 반응형 레이아웃, DOM 이벤트 처리, 비동기 상태 및 렌더링 패턴을 연결하는 예시입니다. 실제 동료평가에서는 코드를 읽고 각 흐름과 선택 이유를 자신의 말로 설명할 수 있도록 학습해야 합니다. 선택 과제는 기본 과제의 실제 배포와 확인 이후 학습자 의사에 따라 진행합니다.
