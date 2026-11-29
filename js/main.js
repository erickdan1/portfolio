/* main.js: estado, navegação e ações de contato. */
(function (App) {
  'use strict';
  const P = window.PORTFOLIO, { h, render } = App;
  const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const state = { focus: 'all', skill: null };

  function apply() {
    document.body.dataset.focus = state.focus;
    $$('#focus .chip').forEach((b) => b.setAttribute('aria-pressed', b.dataset.focus === state.focus));
    $$('.chip--skill').forEach((b) => b.setAttribute('aria-pressed', b.dataset.skill === state.skill));
    const hits = new Set(P.projects.filter((p) => state.skill && p.stack.includes(state.skill)).map((p) => p.id));
    let shown = 0;
    $$('#project-list .proj').forEach((card) => {
      const p = P.projects.find((x) => x.id === card.dataset.id);
      const visible = state.focus === 'all' || p.tags.includes(state.focus);
      card.hidden = !visible; card.classList.toggle('hit', visible && hits.has(p.id)); card.classList.toggle('dim', visible && hits.size > 0 && !hits.has(p.id));
      if (visible) shown++;
    });
    $('#filter-status').textContent = `${shown} de ${P.projects.length} projetos` + (state.skill ? (hits.size ? `, destacando ${state.skill}` : `. Nenhum projeto listado usa ${state.skill}`) : '');
  }
  const pickFocus = (id) => { state.focus = id; apply(); };
  const pickSkill = (n) => { state.skill = state.skill === n ? null : n; apply(); };

  async function copyText(t) {
    try { await navigator.clipboard.writeText(t); return true; } catch (e) {
      const ta = h('textarea', { 'aria-hidden': 'true', style: 'position:fixed;opacity:0' }); ta.value = t; document.body.append(ta); ta.select();
      let ok = false; try { ok = document.execCommand('copy'); } catch (_) {} ta.remove(); return ok;
    }
  }
  function initContact() {
    const btn = $('#copy-email'), status = $('#contact-status');
    btn.addEventListener('click', async () => {
      const ok = await copyText(P.profile.email);
      btn.textContent = ok ? 'E-mail copiado' : 'Copie manualmente';
      status.textContent = ok ? 'E-mail copiado para a área de transferência.' : 'Não foi possível copiar: ' + P.profile.email;
      setTimeout(() => { btn.textContent = 'Copiar e-mail'; }, 2000);
    });
    $('#export-json').addEventListener('click', () => {
      const { profile, skills, timeline, projects, services } = P;
      const url = URL.createObjectURL(new Blob([JSON.stringify({ profile, skills, timeline, projects, services }, null, 2)], { type: 'application/json' }));
      const a = h('a', { href: url, download: 'erick-daniel-perfil.json' }); document.body.append(a); a.click(); a.remove(); URL.revokeObjectURL(url);
    });
    $('#mail-link').textContent = P.profile.email; $('#mail-link').href = 'mailto:' + P.profile.email;
    $('#cv-link').href = P.profile.cv; $('#in-link').href = P.profile.linkedin; $('#gh-link').href = P.profile.github;
  }

  function initTheme() {
    const btn = $('#theme-btn'); if (!btn) return;
    btn.addEventListener('click', () => {
      const cur = document.documentElement.dataset.theme || (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
      const next = cur === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = next;
      try { localStorage.setItem('theme', next); } catch (e) { /* armazenamento indisponível */ }
    });
  }

  function initChrome() {
    const btn = $('#menu-icon'), nav = $('#navbar'), header = $('.header');
    const setOpen = (o) => { nav.classList.toggle('active', o); btn.setAttribute('aria-expanded', o); btn.textContent = o ? 'Fechar' : 'Menu'; };
    btn.addEventListener('click', () => setOpen(!nav.classList.contains('active')));
    nav.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });
    const links = new Map($$('.navbar a').map((a) => [a.getAttribute('href').slice(1), a]));
    const IO = window.IntersectionObserver || class { observe() {} unobserve() {} };
    const spy = new IO((es) => es.filter((e) => e.isIntersecting).forEach(({ target }) => {
      links.forEach((a) => a.classList.remove('active')); links.get(target.id)?.classList.add('active'); }), { rootMargin: '-40% 0px -55% 0px' });
    $$('main section[id]').forEach((s) => spy.observe(s));
    let on = false; addEventListener('scroll', () => { const n = scrollY > 8; if (n !== on) { on = n; header.classList.toggle('sticky', on); } }, { passive: true });
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } }), { threshold: 0.1 });
      $$('.reveal').forEach((x) => io.observe(x));
    }
  }

  [() => render.focusBar(P, pickFocus), () => render.projects(P), () => render.skills(P, pickSkill), () => render.timeline(P), () => render.services(P),
    initChrome, () => document.addEventListener('click', (e) => { if (e.target.closest('a[href^="#project-"]')) { state.focus = 'all'; state.skill = null; apply(); } }), initTheme, initContact, () => App.lab.init(), apply].forEach((fn) => { try { fn(); } catch (e) { console.error(e); } });
})(window.App);
