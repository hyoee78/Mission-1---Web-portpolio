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
menu.classList.toggle('active', wideMenu.matches);
syncMenu();
wideMenu.addEventListener('change', closeMenu);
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
try { if (localStorage.getItem('portfolio-theme') === 'dark') state.theme = 'dark'; } catch { /* 저장소 제한 환경 */ }
renderTheme();
themeButton.addEventListener('click', () => {
  state.theme = state.theme === 'dark' ? 'light' : 'dark';
  renderTheme();
  try { localStorage.setItem('portfolio-theme', state.theme); } catch { /* 현재 화면 전환은 유지 */ }
});

// 3. 화면 진입 애니메이션
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(({ target, isIntersecting }) => {
      if (isIntersecting) { target.classList.remove('pending'); observer.unobserve(target); }
    });
  }, { threshold: 0.2 });
  $$('.reveal').forEach((element) => { element.classList.add('pending'); observer.observe(element); });
}

// 4. GitHub API 상태 → 렌더링 (외부 문자열은 HTML 이스케이프)
const escapeHTML = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const card = ({ name, description, language, stargazers_count }) => {
  const url = `https://github.com/${GITHUB_USER}/${encodeURIComponent(name)}`;
  return `<article class="project-card"><span class="repo-label">PUBLIC REPOSITORY</span><h3>${escapeHTML(name)}</h3><p>${escapeHTML(description || '저장소 설명이 등록되지 않았습니다.')}</p><div class="project-meta"><span class="tag">${escapeHTML(language || '언어 미지정')}</span><span>★ ${escapeHTML(stargazers_count ?? 0)}</span></div><a class="text-link" href="${escapeHTML(url)}" target="_blank" rel="noopener noreferrer">저장소 보기 ↗</a></article>`;
};
const renderProjects = () => {
  const { status, items, message } = state.projects;
  projectGrid.innerHTML = '';
  projectStatus.textContent = '';
  projectGrid.setAttribute('aria-busy', String(status === 'loading'));
  if (status === 'loading') {
    projectStatus.innerHTML = '<span class="spinner" aria-hidden="true"></span>프로젝트를 불러오는 중입니다.';
  } else if (status === 'success') {
    projectStatus.textContent = `공개 저장소 ${items.length}개`;
    projectGrid.innerHTML = items.map(card).join('');
  } else if (status === 'empty') {
    projectStatus.textContent = '표시할 프로젝트가 없습니다.';
  } else {
    projectStatus.textContent = `프로젝트를 불러올 수 없습니다. ${message}`;
    const retry = document.createElement('button');
    retry.type = 'button'; retry.className = 'button secondary'; retry.textContent = '다시 시도';
    retry.addEventListener('click', loadProjects); projectStatus.append(retry);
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
      items.push(...data.filter((repo) => typeof repo.name === 'string' && repo.private !== true));
      if (data.length < 100 || !response.headers.get('Link')?.includes('rel="next"')) break;
    }
    state.projects = { status: items.length ? 'success' : 'empty', items, message: '' };
  } catch (error) {
    state.projects = { status: 'error', items: [], message: error.name === 'AbortError' ? '요청 시간이 초과되었습니다.' : error.message };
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
form.addEventListener('submit', (event) => {
  event.preventDefault(); success.hidden = true;
  fields.forEach((field) => { state.errors[field.id] = validate(field); renderField(field); });
  const firstInvalid = fields.find((field) => state.errors[field.id]);
  if (firstInvalid) { firstInvalid.focus(); return; }
  form.reset(); state.errors = {}; fields.forEach(renderField);
  success.textContent = '입력 검증에 성공했습니다. 실제 메시지는 전송되지 않았습니다.';
  success.hidden = false;
});
