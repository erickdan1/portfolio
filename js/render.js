/* render.js: constrói a interface a partir de PORTFOLIO. Sem innerHTML: conteúdo entra como texto. */
(function (App) {
  'use strict';
  const h = (tag, attrs = {}, ...kids) => {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v == null || v === false) continue;
      if (k === 'class') el.className = v;
      else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
      else el.setAttribute(k, v === true ? '' : v);
    }
    kids.flat().forEach((c) => c != null && el.append(c.nodeType ? c : document.createTextNode(c)));
    return el;
  };
  const PATHS = {
    eng: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v6c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 11v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/>',
    risk: '<path d="M12 3l7 3v5c0 5-3.2 8.5-7 10-3.8-1.5-7-5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',
    ds: '<path d="M4 20V4M4 20h16"/><path d="M8 16l4-5 3 3 5-7"/>',
    code: '<path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"/>',
    chat: '<path d="M4 5h16v11H9l-5 4z"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/>',
    eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    atom: '<circle cx="12" cy="12" r="1.5"/><ellipse cx="12" cy="12" rx="9" ry="3.5"/><ellipse cx="12" cy="12" rx="9" ry="3.5" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="3.5" transform="rotate(120 12 12)"/>'
  };
  const icon = (n) => { const e = document.createElement('span'); e.className = 'ico'; e.setAttribute('aria-hidden', 'true'); e.innerHTML = '<svg viewBox="0 0 24 24">' + (PATHS[n] || PATHS.code) + '</svg>'; return e; }; /* conteúdo constante, sem dados externos */
  const mount = (sel, ...nodes) => { const r = document.querySelector(sel); if (r) r.replaceChildren(...nodes); return r; };

  function focusBar(P, onPick) {
    const btns = P.focuses.map((f) => h('button', { type: 'button', class: 'chip', 'data-focus': f.id, 'aria-pressed': f.id === 'all', onclick: () => onPick(f.id) }, f.label));
    mount('#focus', ...btns);
  }

  function projects(P, onSkill) {
    const cards = P.projects.map((p) => {
      const a = h('button', { type: 'button', class: 'tab', 'aria-pressed': 'true' }, 'Problema & Decisão');
      const b = h('button', { type: 'button', class: 'tab', 'aria-pressed': 'false' }, 'Arquitetura & Pipeline');
      const pa = h('p', {}, p.problem);
      const pb = h('ol', { class: 'steps', hidden: true }, p.arch.map((s) => h('li', {}, s)));
      const pick = (first) => { a.setAttribute('aria-pressed', first); b.setAttribute('aria-pressed', !first); pa.hidden = !first; pb.hidden = first; };
      a.addEventListener('click', () => pick(true)); b.addEventListener('click', () => pick(false));
      return h('article', { class: 'lens proj', id: 'project-' + p.id, 'data-id': p.id },
        icon(p.icon), h('p', { class: 'meta' }, p.meta), h('h3', {}, p.title),
        p.badges.length ? h('p', { class: 'badges' }, p.badges.map((x) => h('span', { class: 'badge' }, x))) : null,
        h('div', { class: 'tabs', role: 'group', 'aria-label': 'Alternar visão do projeto' }, a, b), pa, pb,
        p.stack.length ? h('p', { class: 'tools' }, p.stack.join(' · ')) : null,
        p.link ? h('p', { class: 'tools' }, h('a', { class: 'link', href: p.link, target: '_blank', rel: 'noopener' }, p.linkLabel)) : null);
    });
    mount('#project-list', ...cards);
  }

  function skills(P, onSkill) {
    const link = (id) => id === 'lab' ? h('a', { class: 'link proof', href: '#lab' }, 'Laboratório')
      : h('a', { class: 'link proof', href: '#project-' + id }, P.projects.find((x) => x.id === id).title.split(':')[0]);
    mount('#skill-groups', ...P.skills.map((c) => h('article', { class: 'lens cap' }, icon(c.icon), h('h3', {}, c.title), h('p', {}, c.text),
      c.note ? h('p', { class: 'for' }, c.note) : null,
      h('div', { class: 'chips' }, c.tools.map((n) => h('button', { type: 'button', class: 'chip chip--skill', 'data-skill': n, 'aria-pressed': 'false', onclick: () => onSkill(n) }, n))),
      h('p', { class: 'proofs' }, h('span', {}, 'Onde aparece:'), c.proofs.map(link)))));
    mount('#soft', ...(P.soft || []).map((t) => h('li', {}, t)));
  }

  function timeline(P) {
    mount('#timeline', ...P.timeline.map((t) => h('div', { class: 'row' }, h('p', { class: 'year' }, t.when), h('div', {}, h('h3', {}, t.title), h('p', {}, t.text)))));
  }
  function services(P) {
    mount('#services', ...P.services.map(([t, d, ic]) => h('article', { class: 'lens' }, icon(ic), h('h3', {}, t), h('p', {}, d))));
  }

  App.h = h; App.render = { focusBar, projects, skills, timeline, services };
})(window.App = window.App || {});
