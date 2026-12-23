'use strict';
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
const GITHUB_USER = 'hyoee78';
const state = { theme: 'light', projects: { status: 'loading', items: [], message: '' }, errors: {} };
const menu = $('#nav-links');
const menuButton = $('#menu-toggle');
const themeButton = $('#theme-toggle');
const projectStatus = $('#project-status');
const projectGrid = $('#project-grid');
const form = $('#contact-form');
const fields = $$('#contact-form input, #contact-form textarea');
const success = $('#form-success');

// 1. 반응형 메뉴와 스크롤
const syncMenu = () => {
  const open = menu.classList.contains('active');
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
};
const closeMenu = () => { menu.classList.remove('active'); syncMenu(); };
menuButton.addEventListener('click', () => { menu.classList.toggle('active'); syncMenu(); });
$$('#nav-links a').forEach((link) => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.classList.contains('active')) { closeMenu(); menuButton.focus(); }
});
const wideMenu = window.matchMedia('(min-width: 768px)');
const adjustMenu = () => {
  menuButton.hidden = wideMenu.matches;
  closeMenu();
};
adjustMenu();
wideMenu.addEventListener('change', adjustMenu);
const renderScroll = () => {
  $('#header').classList.toggle('scrolled', window.scrollY >= 60);
  $('#back-top').hidden = window.scrollY < 300;
};
window.addEventListener('scroll', renderScroll, { passive: true });
$('#back-top').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'auto' }));
renderScroll();

// 2. 테마 상태 → DOM → 저장
const renderTheme = () => {
  document.documentElement.dataset.theme = state.theme;
  const dark = state.theme === 'dark';
  themeButton.setAttribute('aria-pressed', String(dark));
  themeButton.setAttribute('aria-label', dark ? '라이트 모드 전환' : '다크 모드 전환');
  $('#theme-icon').textContent = dark ? '☀' : '☾';
};
const systemTheme = matchMedia('(prefers-color-scheme: dark)');
let chosen = null;
try { chosen = localStorage.getItem('portfolio-theme'); } catch {}
const applyTheme = () => {
  const manual = chosen === 'dark' || chosen === 'light';
  state.theme = manual ? chosen : (systemTheme.matches ? 'dark' : 'light');
  $('#auto-theme').hidden = !manual;
  renderTheme();
};
systemTheme.addEventListener('change', applyTheme);
themeButton.addEventListener('click', () => {
  chosen = state.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('portfolio-theme', chosen); } catch {}
  applyTheme();
});
$('#auto-theme').addEventListener('click', () => {
  chosen = null;
  try { localStorage.removeItem('portfolio-theme'); } catch {}
  applyTheme();
  themeButton.focus();
});
applyTheme();

if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const walker = document.createTreeWalker($('#hero-title'), NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  const letters = nodes.flatMap(node => {
    const parts = Array.from(node.data, char => {
      const part = document.createElement('bdi');
      part.textContent = char;
      part.className = 'waiting-letter';
      return part;
    });
    node.replaceWith(...parts);
    return parts;
  });
  let i = 0;
  const timer = setInterval(() => {
    letters[i++].classList.remove('waiting-letter');
    if (i === letters.length) clearInterval(timer);
  }, 3500 / letters.length);
}

// 3. 화면 진입 애니메이션
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(({ target, isIntersecting }) => {
      if (isIntersecting) { target.classList.remove('pending'); observer.unobserve(target); }
    });
  }, { threshold: 0.2 });
  $$('.reveal').forEach((element) => { element.classList.add('pending'); observer.observe(element); });
}

// 공개 목록을 불러올 수 없을 때만 사용하는 제출 시점의 기록
const snapshot = [
  ['Mission-1---Web-portpolio', 'JavaScript', 'HTML·CSS·JavaScript로 만든 정효이의 반응형 포트폴리오입니다. GitHub 프로젝트를 언어별로 탐색하고 Formspree로 문의할 수 있습니다.'],
  ['Mission-3', 'Python', 'Python으로 곱셈과 누적 연산(MAC)을 구현한 미니 NPU 시뮬레이터입니다. 입력 행렬의 패턴을 판별하고 연산 시간을 비교합니다.'],
  ['Mission-2', 'Python', '《찰리와 초콜릿 공장》의 줄거리를 복습하는 Python 4지선다 퀴즈입니다. 터미널에서 문제를 풀고 새 문제를 추가할 수 있습니다.'],
  ['Mission-1', 'Shell', 'macOS에서 Docker로 NGINX 웹 서버를 구축하고 파일 권한, 포트 연결, 볼륨 백업과 복구를 실습한 기록입니다.'],
  ['codyssey-python-quiz', null, '코디세이 Python 콘솔 퀴즈의 초기 저장소입니다. 완성한 게임과 테스트 코드는 Mission-2에 있습니다.'],
  ['hyo-codyssey', null, '코디세이 입학연수에서 사용한 Linux 개발 환경과 Bash, Docker, Git 버전을 README에 정리했습니다.']
].map(([name, language, description]) => ({name, language, description}));
const apiNote = $('#api-note');
// 4. GitHub API 상태 → 렌더링 (외부 문자열은 HTML 이스케이프)
const escapeHTML = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const card = ({ name, description, language, stargazers_count }) => {
  const url = `https://github.com/${GITHUB_USER}/${encodeURIComponent(name)}`;
  return `<article class="project-card"><span class="repo-label">PUBLIC REPOSITORY</span><h3>${escapeHTML(name)}</h3><p>${escapeHTML(description || snapshot.find(repo => repo.name === name)?.description || 'GitHub에서 자세히 보기')}</p><div class="project-meta"><span class="tag">${escapeHTML(language || '언어 미지정')}</span><span>${stargazers_count == null ? '' : '★ ' + escapeHTML(stargazers_count)}</span></div><a class="text-link" href="${escapeHTML(url)}" target="_blank" rel="noopener noreferrer">저장소 보기 ↗</a></article>`;
};
const filters = $('#filters');
const languageOf = repo => repo.language || '언어 미지정';
const showLanguage = (language) => {
  state.language = language;
  const items = state.projects.items;
  const visible = language ? items.filter(repo => languageOf(repo) === language) : items;
  $$('#filters button').forEach(button => button.setAttribute('aria-pressed', String(button.value === state.language)));
  projectStatus.textContent = (language || '전체') + ' · 공개 저장소 ' + visible.length + '개';
  projectGrid.innerHTML = visible.map(card).join('');
};
// 필터 버튼을 다시 만들어도 부모의 클릭 리스너는 유지됩니다.
filters.addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (button && filters.contains(button)) showLanguage(button.value);
});
const renderProjects = () => {
  const { status, items, message } = state.projects;
  apiNote.replaceChildren();
  filters.hidden = true; filters.replaceChildren();
  projectGrid.innerHTML = '';
  projectStatus.textContent = '';
  projectGrid.setAttribute('aria-busy', String(status === 'loading'));
  if (status === 'loading') {
    projectStatus.innerHTML = '<span class="spinner" aria-hidden="true"></span>프로젝트를 불러오는 중입니다.';
  } else if (status === 'success' || status === 'error') {
    if (status === 'error') {

    apiNote.textContent = `프로젝트를 불러올 수 없습니다. ${message} 저장해 둔 목록을 표시합니다.`;
    const retry = document.createElement('button');
    retry.type = 'button'; retry.className = 'button secondary'; retry.textContent = '다시 시도';
    retry.addEventListener('click', loadProjects); apiNote.append(retry);
    }
    filters.hidden = false;
    ['', ...new Set(items.map(languageOf))].forEach(language => {
      const button = document.createElement('button');
      button.type = 'button';
      button.value = language;
      button.textContent = language || '전체';
      filters.append(button);
    });
    showLanguage('');
  } else if (status === 'empty') {
    projectStatus.textContent = '표시할 프로젝트가 없습니다.';

  }
};
const loadProjects = async () => {
  state.projects = { status: 'loading', items: [], message: '' }; renderProjects();
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10000);
  try {
    const items = [];
    for (let page = 1; ; page += 1) {
      const response = await fetch(`https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&per_page=100&page=${page}`, { signal: controller.signal });
      if (response.status === 403 || response.status === 429) throw new Error('API 요청 제한 또는 접근 제한입니다. 잠시 후 다시 시도해 주세요.');
      if (!response.ok) throw new Error(`GitHub 응답 오류 (${response.status})`);
      const data = await response.json();
      if (!Array.isArray(data)) throw new Error('응답 형식이 올바르지 않습니다.');
      items.push(...data.filter((repo) => typeof repo.name === 'string' && repo.private !== true && repo.name.toLowerCase() !== 'study-for-test'));
      if (data.length < 100 || !response.headers.get('Link')?.includes('rel="next"')) break;
    }
    state.projects = { status: items.length ? 'success' : 'empty', items, message: '' };
  } catch (error) {
    state.projects = { status: 'error', items: snapshot, message: error.name === 'AbortError' ? '요청 시간이 초과되었습니다.' : error.message };
  } finally { clearTimeout(timeout); renderProjects(); }
};
loadProjects();

// 5. 입력 이벤트 → 검증 상태 → 오류 메시지
const validate = (field) => {
  const value = field.value.trim();
  if (!value) return { name: '이름을 입력해 주세요.', email: '이메일을 입력해 주세요.', message: '메시지를 입력해 주세요.' }[field.id];
  if (field.id === 'email' && (field.validity.typeMismatch || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))) return '올바른 이메일 형식을 입력해 주세요.';
  return '';
};
const renderField = (field) => {
  const error = state.errors[field.id] || '';
  $(`#${field.id}-error`).textContent = error;
  field.setAttribute('aria-invalid', String(Boolean(error)));
};
fields.forEach((field) => field.addEventListener('input', () => {
  success.hidden = true;
  state.errors[field.id] = validate(field); renderField(field);
}));
form.addEventListener('submit', async (event) => {
  event.preventDefault(); success.hidden = true;
  fields.forEach((field) => { state.errors[field.id] = validate(field); renderField(field); });
  const firstInvalid = fields.find((field) => state.errors[field.id]);
  if (firstInvalid) { firstInvalid.focus(); return; }
  const send = form.querySelector('button[type=submit]');
  if (send.disabled) return;
  success.hidden = false;
  success.classList.remove('failed');
  const endpoint = form.getAttribute('action');
  if (!endpoint) {
    success.textContent = '입력값이 올바릅니다. 수신처 연결 전이라 전송되지 않았습니다.';
    return;
  }
  const body = new FormData(form);
  send.disabled = true;
  fields.forEach(field => field.readOnly = true);
  success.textContent = '보내는 중입니다…';
  try {
    const response = await fetch(endpoint, {method:'POST',body,headers:{Accept:'application/json'},signal:AbortSignal.timeout(15000)});
    if (!response.ok || (await response.json()).ok === false) throw new Error('Submission not confirmed');
    form.reset();
    state.errors = {};
    success.textContent = '문의가 접수되었습니다. 감사합니다.';
  } catch {
    success.classList.add('failed');
    success.textContent = '접수를 확인하지 못했습니다. 입력 내용은 유지했습니다. 잠시 후 다시 시도해 주세요.';
  } finally {
    send.disabled = false;
    fields.forEach(field => field.readOnly = false);
  }
});
