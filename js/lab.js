/* lab.js: simulador de quality gate de extração. Dados 100% sintéticos, reprodutíveis pela semente. */
(function (App) {
  'use strict';
  const ALIAS = { data: ['data', 'dt_lancamento', 'date'], conta: ['conta', 'cod_conta', 'account'], valor: ['valor', 'vlr', 'amount'], doc: ['doc', 'num_doc'] };
  const KEYS = Object.keys(ALIAS), N = 10;
  const rng = (s) => () => { s |= 0; s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const pad = (n) => String(n).padStart(2, '0'), cc = (c) => pad(c % 100), whole = (c) => Math.floor(c / 100);
  const thou = (c) => String(whole(c)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  const money = (c) => (c < 0 ? '-' : '') + thou(Math.abs(c)) + ',' + cc(Math.abs(c));
  const lenient = (s) => Number(String(s).replace(/\./g, '').replace(',', '.')) || 0;

  /* Três fontes, três convenções: separador, formato de data e de número. */
  const SRC = [
    { id: 'A', name: 'ERP A', sep: ';', head: ['Data', 'Conta', 'Valor', 'Doc'], fmt: 'dd/mm/aaaa · 1.234,56', date: (d) => `${pad(d)}/03/2026`, num: (c) => `${thou(c)},${cc(c)}`, dre: /^(\d{2})\/(\d{2})\/(\d{4})$/, ord: [1, 2, 3], nre: /^\d{1,3}(\.\d{3})*,\d{2}$/, pn: lenient },
    { id: 'B', name: 'ERP B', sep: ',', head: ['dt_lancamento', 'cod_conta', 'vlr', 'num_doc'], fmt: 'aaaa-mm-dd · 1234.56', date: (d) => `2026-03-${pad(d)}`, num: (c) => `${whole(c)}.${cc(c)}`, dre: /^(\d{4})-(\d{2})-(\d{2})$/, ord: [3, 2, 1], nre: /^\d+\.\d{2}$/, pn: (s) => Number(s) || 0 },
    { id: 'C', name: 'Planilha', sep: ';', head: ['DATE', 'ACCOUNT', 'AMOUNT', 'DOC'], fmt: 'dd-mm-aaaa · 1234,56', date: (d) => `${pad(d)}-03-2026`, num: (c) => `${whole(c)},${cc(c)}`, dre: /^(\d{2})-(\d{2})-(\d{4})$/, ord: [1, 2, 3], nre: /^\d+,\d{2}$/, pn: lenient }
  ];
  const validDate = (s, src) => { const m = s.match(src.dre); if (!m) return false; const d = +m[src.ord[0]], mo = +m[src.ord[1]], y = +m[src.ord[2]], t = new Date(y, mo - 1, d); return t.getFullYear() === y && t.getMonth() === mo - 1 && t.getDate() === d; };

  function extract(src, rows, f) {
    const head = [...src.head];
    let list = rows.map((x) => [src.date(x.day), x.conta, src.num(x.cents), x.doc]);
    if (f.header && src.id === 'B') head[2] = 'vl_total';
    if (f.date && src.id === 'A') list[1][0] = '31/02/2026';
    if (f.decimal && src.id === 'C') [1, 2].forEach((i) => { list[i][2] = `${whole(rows[i].cents)}.${cc(rows[i].cents)}`; });
    if (f.loss && src.id === 'B') list = list.filter((_, i) => i !== 4 && i !== 7);
    if (f.dup && src.id === 'A') list.push([...list[2]], [...list[6]]);
    return { src, head, list };
  }

  /* Núcleo puro: mesma semente e mesmas falhas dão sempre o mesmo resultado. */
  function run(seed, f) {
    const r = rng(seed), plan = SRC.map((src) => {
      const rows = Array.from({ length: N }, (_, i) => ({ day: 1 + Math.floor(r() * 28), conta: ['1.1.01', '3.1.02', '4.2.01'][Math.floor(r() * 3)], cents: 10000 + Math.floor(r() * 900000), doc: `${src.id}-${pad(i + 1)}` }));
      return { rows, total: rows.reduce((a, x) => a + x.cents, 0) };
    });
    const raw = SRC.map((src, i) => extract(src, plan[i].rows, f));
    const g = { schema: [], types: [], dup: [], count: [], recon: [] }, quar = [];
    let received = 0, accepted = 0, naive = 0;
    raw.forEach(({ src, head, list }, i) => {
      received += list.length;
      const idx = {}; KEYS.forEach((k) => { idx[k] = head.findIndex((h) => ALIAS[k].includes(h.toLowerCase())); });
      list.forEach((row) => { naive += Math.round(src.pn(row[2]) * 100); });
      const missing = KEYS.filter((k) => idx[k] < 0);
      if (missing.length) {
        g.schema.push(`${src.name}: coluna não mapeada (${missing.join(', ')}). Fonte bloqueada.`);
        list.forEach((row) => quar.push({ src: src.name, doc: row[3], reason: 'fonte bloqueada no esquema' }));
      } else {
        const seen = new Set(), ok = [], tally = {};
        list.forEach((row) => {
          const [d, c, v, doc] = KEYS.map((k) => row[idx[k]]);
          let why = !validDate(d, src) ? 'data inválida' : !src.nre.test(v) ? 'valor fora do formato esperado' : null;
          if (!why) { const key = [d, c, doc, v].join('|'); if (seen.has(key)) why = 'duplicada'; else seen.add(key); }
          if (why) { quar.push({ src: src.name, doc, reason: why }); tally[why] = (tally[why] || 0) + 1; } else ok.push(Math.round(src.pn(v) * 100));
        });
        Object.entries(tally).forEach(([why, n]) => (why === 'duplicada' ? g.dup : g.types).push(`${src.name}: ${n} linha(s) ${why}.`));
        accepted += ok.length;
        if (ok.length !== N) g.count.push(`${src.name}: ${ok.length} de ${N} linhas esperadas.`);
        const diff = ok.reduce((a, b) => a + b, 0) - plan[i].total;
        if (diff !== 0) g.recon.push(`${src.name}: diferença de ${money(diff)} contra o controle.`);
        return;
      }
      g.count.push(`${src.name}: 0 de ${N} linhas esperadas.`);
      g.recon.push(`${src.name}: diferença de ${money(-plan[i].total)} contra o controle.`);
    });
    const ctrl = plan.reduce((a, p) => a + p.total, 0);
    const gates = [['Esquema', 'Colunas mapeadas para o modelo canônico', g.schema], ['Tipos', 'Datas e valores no formato esperado de cada fonte', g.types],
      ['Duplicidade', 'Chave data + conta + documento + valor é única', g.dup], ['Completude', 'Contagem de linhas igual ao controle da extração', g.count],
      ['Reconciliação', 'Soma das linhas igual ao total de controle', g.recon]].map(([name, desc, fails]) => ({ name, desc, fails }));
    return { raw, gates, quar, received, accepted, naiveDiff: naive - ctrl, blocked: gates.some((x) => x.fails.length) };
  }

  function init() {
    const root = document.querySelector('#lab-gates'); if (!root) return;
    const { h } = App, $ = (s) => document.querySelector(s), boxes = [...document.querySelectorAll('[data-fault]')];
    let seed = 11;
    function draw() {
      const f = {}; boxes.forEach((b) => { f[b.dataset.fault] = b.checked; });
      const res = run(seed, f), q = res.quar.length;
      $('#lab-raw').replaceChildren(...res.raw.map(({ src, head, list }) => h('details', { class: 'raw', open: true }, h('summary', {}, `${src.name} (${src.fmt})`),
        h('pre', { tabindex: '0' }, [head, ...list.slice(0, 3)].map((x) => x.join(src.sep)).join('\n') + (list.length > 3 ? '\n…' : '')))));
      root.replaceChildren(...res.gates.map((x) => h('li', { class: 'gate' },
        h('p', { class: 'gate-top' }, h('strong', {}, x.name), h('span', { class: 'st ' + (x.fails.length ? 'st--fail' : 'st--ok') }, x.fails.length ? '✕ Falhou' : '✓ Aprovado')),
        h('p', { class: 'for' }, x.desc), x.fails.length ? h('ul', { class: 'fails' }, x.fails.map((t) => h('li', {}, t))) : null)));
      const rows = [['Linhas recebidas', res.received], ['Aprovadas', res.accepted], ['Em quarentena', q],
        ['Total sem verificação vs controle', res.naiveDiff === 0 ? 'sem diferença' : money(res.naiveDiff)], ['Entrega', res.blocked ? 'Bloqueada' : 'Liberada']];
      $('#lab-stats').replaceChildren(...rows.map(([k, v]) => h('div', { class: 'tile' + (k === 'Entrega' ? (res.blocked ? ' tile--bad' : ' tile--ok') : '') }, h('dt', {}, k), h('dd', {}, String(v)))));
      $('#lab-verdict').textContent = res.blocked
        ? `Entrega bloqueada: ${res.gates.filter((x) => x.fails.length).length} verificação(ões) falharam e ${q} linha(s) foram para a quarentena. Sem essas verificações, os defeitos seguiriam para a análise${res.naiveDiff ? ` e o total ficaria ${money(res.naiveDiff)} distante do controle` : ''}.`
        : 'Todas as verificações passaram: entrega liberada, com contagem e total iguais ao controle.';
      $('#lab-verdict').classList.toggle('is-blocked', res.blocked);
      $('#lab-quar').replaceChildren(h('summary', {}, `Quarentena (${q})`), h('ul', { class: 'fails' }, res.quar.slice(0, 8).map((x) => h('li', {}, `${x.src} · ${x.doc}: ${x.reason}`)), q > 8 ? h('li', {}, `… e mais ${q - 8}`) : null));
      $('#lab-quar').hidden = !q;
    }
    boxes.forEach((b) => b.addEventListener('change', draw));
    $('#lab-reset').addEventListener('click', () => { boxes.forEach((b) => { b.checked = false; }); draw(); });
    $('#lab-new').addEventListener('click', () => { seed++; draw(); });
    draw();
  }
  App.lab = { init, run };
})(window.App = window.App || {});
