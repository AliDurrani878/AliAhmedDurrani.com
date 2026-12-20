(function () {
  var NS = 'http://www.w3.org/2000/svg';
  var N = {
    MA: [573, 32, 'Multilateral agreements', '(Kyoto, Paris, SDGs)'], V: [880, 32, 'Vision 2025'], DG: [1103, 38, 'Desired GDP', 'growth rate'],
    GG: [1139, 199, 'Gap in GDP', 'growth rate'], NP: [836, 202, 'National policies'], CG: [981, 339, 'Current GDP', 'growth rate'],
    POP: [1207, 347, 'Population'], ER: [1130, 453, 'Energy', 'requirements'], EG: [848, 452, 'Energy gap'], DA: [709, 344, 'Decision on action'],
    COAL: [564, 455, 'Coal power', 'plants'], HYD: [390, 446, 'Hydro power'], NUC: [240, 446, 'Nuclear power', 'plants'], CAP: [722, 582, 'Current energy', 'capacity'],
    CE: [392, 226, 'Current GHG', 'emissions'], GH: [394, 139, 'Gap in GHG', 'emissions'], DL: [573, 140, 'Desired level of', 'GHG emissions'], CC: [236, 139, 'Climate', 'change'],
    RW: [78, 448, 'Radioactive', 'nuclear waste'], PW: [243, 660, 'Political willingness', '(investment, coal funds)']
  };
  // id: [from, to, sign, curvature, delay, thin]
  var E = {
    e1: ['MA', 'V', '+', 0], e2: ['V', 'DG', '+', 0], e3: ['V', 'NP', '+', 0, 0, 1], e4: ['DG', 'GG', '+', -30], e5: ['GG', 'NP', '+', 105],
    e6: ['NP', 'CG', '+', 45], e7: ['CG', 'GG', '−', 50], e8: ['NP', 'DA', '+', 35], e9: ['NP', 'DL', '+', 22, 0, 1], e10: ['DL', 'GH', '−', 0, 0, 1],
    e11: ['CE', 'GH', '+', 0, 0, 1], e12: ['GH', 'CC', '+', 0, 0, 1], e13: ['CG', 'ER', '+', -30], e14: ['POP', 'ER', '+', -25], e15: ['ER', 'EG', '+', -150],
    e16: ['EG', 'CG', '−', -25], e17: ['ER', 'NP', '+', 150], e18: ['EG', 'DA', '+', 40], e19: ['DA', 'COAL', '+', 35], e20: ['DA', 'HYD', '+', 60, 1],
    e21: ['DA', 'NUC', '+', 120, 1], e22: ['COAL', 'CAP', '+', 40, 1], e23: ['HYD', 'CAP', '+', 110, 1], e24: ['NUC', 'CAP', '+', 190, 1], e25: ['CAP', 'EG', '−', 45],
    e26: ['CAP', 'CG', '+', 170], e27: ['COAL', 'CE', '+', 20], e28: ['HYD', 'CE', '−', -45], e29: ['NUC', 'CE', '−', -70], e30: ['NUC', 'RW', '+', 0, 0, 1],
    e31: ['COAL', 'PW', '+', -70], e32: ['PW', 'HYD', '−', -60], e33: ['PW', 'NUC', '−', -35]
  };
  var MARKS = { B1: [990, 215], B2: [1052, 425], B3: [712, 462], B4: [487, 500], B5: [345, 540], R1: [860, 590], R2: [236, 588], R3: [1088, 256] };
  var STEPS = [
    { id: 'All', kind: 'N', title: 'The whole system', text: 'Twenty variables and eight feedback loops. Press Play, or pick a loop, to see them one at a time.', edges: [] },
    { id: 'B1', kind: 'B', title: 'Economic growth', text: 'Vision 2025 sets a growth target. The gap between the target and actual growth drives national policies. Those policies lift growth, which closes the gap.', edges: ['e1', 'e2', 'e4', 'e5', 'e6', 'e7'] },
    { id: 'B2', kind: 'B', title: 'Energy demand', text: 'Growth and population raise energy requirements. When supply falls short the energy gap widens, and that drags growth back down.', edges: ['e14', 'e13', 'e15', 'e16'] },
    { id: 'B3', kind: 'B', title: 'The quick fix: coal', text: 'A wide energy gap forces a decision. Coal plants are the fastest to build. They add capacity, and the gap narrows.', edges: ['e18', 'e19', 'e22', 'e25'] },
    { id: 'R1', kind: 'R', title: 'Why the fix feeds itself', text: 'New capacity lets the economy grow. Growth raises energy requirements, and the gap opens again. The same decision gets made: more coal.', edges: ['e18', 'e19', 'e22', 'e26', 'e13', 'e15'] },
    { id: 'R2', kind: 'R', title: 'Crowding out the alternatives', text: 'Every coal plant builds political will and funding for coal. That pulls investment away from hydro and nuclear, so they add less capacity. The gap stays open, and the next decision is coal again.', edges: ['e19', 'e31', 'e32', 'e33', 'e23', 'e24', 'e25', 'e18'] },
    { id: 'B4', kind: 'B', title: 'The slower answer: hydro', text: 'The same decision could build hydro power. It closes the gap too, but only after long delays.', edges: ['e18', 'e20', 'e23', 'e25'] },
    { id: 'B5', kind: 'B', title: 'Nuclear', text: 'Nuclear works the same way as hydro, with long delays of its own, and it leaves radioactive waste.', edges: ['e18', 'e21', 'e24', 'e25', 'e30'] },
    { id: 'R3', kind: 'R', title: 'Policy chases demand', text: 'Policies push growth, growth raises energy requirements, and rising requirements call for more policy.', edges: ['e6', 'e13', 'e17'] },
    { id: 'GHG', kind: 'N', title: 'The cost', text: 'Coal raises greenhouse gas emissions; hydro and nuclear lower them. Emissions above the desired level widen the emissions gap and add to climate change.', edges: ['e27', 'e28', 'e29', 'e11', 'e9', 'e10', 'e12'] }
  ];

  var svg = document.getElementById('cld');
  function el(name, attrs, parent) { var e = document.createElementNS(NS, name); for (var k in attrs) e.setAttribute(k, attrs[k]); (parent || svg).appendChild(e); return e; }
  function half(n) { var w = Math.max(n[2].length, (n[3] || '').length) * 3.4 + 9, h = (n[3] ? 18 : 10) + 7; return [w, h]; }
  function inside(p, n, pad) { var hw = half(n); return Math.abs(p[0] - n[0]) < hw[0] + pad && Math.abs(p[1] - n[1]) < hw[1] + pad; }

  var defs = el('defs', {});
  ['ink', 'B', 'R', 'N'].forEach(function (k) {
    var m = el('marker', { id: 'ah-' + k, viewBox: '0 0 10 10', refX: '8.5', refY: '5', markerWidth: '7', markerHeight: '7', orient: 'auto-start-reverse', markerUnits: 'userSpaceOnUse' }, defs);
    el('path', { d: 'M0,0 L10,5 L0,10 z', fill: k === 'ink' ? '#17201c' : k === 'B' ? '#17707f' : k === 'R' ? '#ad4429' : '#0f4f41' }, m);
  });
  svg.querySelectorAll('marker').forEach(function (m) { m.setAttribute('markerWidth', '11'); m.setAttribute('markerHeight', '11'); });

  var gEdges = el('g', {}), gNodes = el('g', {}), gMarks = el('g', {});
  var edgeEls = {};
  Object.keys(E).forEach(function (id) {
    var e = E[id], a = N[e[0]], b = N[e[1]], dx = b[0] - a[0], dy = b[1] - a[1], len = Math.sqrt(dx * dx + dy * dy);
    var cx = (a[0] + b[0]) / 2 + (-dy / len) * e[3] * 2, cy = (a[1] + b[1]) / 2 + (dx / len) * e[3] * 2, pts = [];
    for (var i = 0; i <= 60; i++) {
      var t = i / 60, u = 1 - t, p = [u * u * a[0] + 2 * u * t * cx + t * t * b[0], u * u * a[1] + 2 * u * t * cy + t * t * b[1]];
      if (!inside(p, a, 3) && !inside(p, b, 7)) pts.push(p);
    }
    var d = pts.map(function (p, i) { return (i ? 'L' : 'M') + p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' ');
    var path = el('path', { d: d, 'class': 'edge' + (e[5] ? ' thin' : ''), 'marker-end': 'url(#ah-ink)' }, gEdges);
    var q = pts[pts.length - 1], r = pts[Math.max(0, pts.length - 5)], tx = q[0] - r[0], ty = q[1] - r[1], tl = Math.sqrt(tx * tx + ty * ty) || 1;
    var sign = el('text', { 'class': 'sign', x: (q[0] - tx / tl * 6 + (-ty / tl) * 13).toFixed(1), y: (q[1] - ty / tl * 6 + (tx / tl) * 13).toFixed(1) }, gEdges);
    sign.textContent = e[2];
    var parts = [path, sign];
    if (e[4]) {
      var m = pts[Math.floor(pts.length / 2)], m2 = pts[Math.floor(pts.length / 2) + 1], ux = m2[0] - m[0], uy = m2[1] - m[1], ul = Math.sqrt(ux * ux + uy * uy) || 1; ux /= ul; uy /= ul;
      [-3, 3].forEach(function (o) { parts.push(el('line', { 'class': 'delay', x1: m[0] + ux * o - uy * 8, y1: m[1] + uy * o + ux * 8, x2: m[0] + ux * o + uy * 8, y2: m[1] + uy * o - ux * 8 }, gEdges)); });
    }
    edgeEls[id] = parts;
  });
  var nodeEls = {};
  Object.keys(N).forEach(function (k) {
    var n = N[k], hw = half(n), g = el('g', { 'class': 'node' }, gNodes);
    el('rect', { x: n[0] - hw[0], y: n[1] - hw[1], width: hw[0] * 2, height: hw[1] * 2 }, g);
    var t = el('text', { x: n[0], y: n[1] + (n[3] ? -3 : 5) }, g); t.textContent = n[2];
    if (n[3]) { var t2 = el('text', { x: n[0], y: n[1] + 14 }, g); t2.textContent = n[3]; }
    nodeEls[k] = g;
  });
  var markEls = {};
  Object.keys(MARKS).forEach(function (k) {
    var g = el('g', { 'class': 'loopmark', tabindex: '0', role: 'button', 'aria-label': 'Show loop ' + k }, gMarks);
    el('circle', { cx: MARKS[k][0], cy: MARKS[k][1], r: 17 }, g);
    var t = el('text', { x: MARKS[k][0], y: MARKS[k][1] + 1 }, g); t.textContent = k;
    function go() { stop(); show(STEPS.findIndex(function (s) { return s.id === k; })); }
    g.addEventListener('click', go); g.addEventListener('keydown', function (ev) { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); go(); } });
    markEls[k] = g;
  });

  var stepsBox = document.getElementById('steps'), cur = 0, timer = null, playBtn = document.getElementById('play');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  STEPS.forEach(function (s, i) {
    var b = document.createElement('button'); b.type = 'button'; b.textContent = s.id === 'All' ? 'Whole system' : s.id === 'GHG' ? 'Emissions' : s.id + ' · ' + s.title;
    b.addEventListener('click', function () { stop(); show(i); }); stepsBox.appendChild(b);
  });

  function show(i) {
    cur = (i + STEPS.length) % STEPS.length; var s = STEPS[cur];
    svg.setAttribute('class', (s.edges.length ? 'focus ' : '') + s.kind);
    Object.keys(edgeEls).forEach(function (id) { edgeEls[id].forEach(function (p) { p.classList.remove('on'); }); var p0 = edgeEls[id][0]; p0.style.transition = ''; p0.style.strokeDasharray = ''; p0.style.strokeDashoffset = ''; p0.setAttribute('marker-end', 'url(#ah-ink)'); });
    Object.keys(nodeEls).forEach(function (k) { nodeEls[k].classList.remove('on'); });
    Object.keys(markEls).forEach(function (k) { markEls[k].classList.toggle('on', k === s.id); });
    s.edges.forEach(function (id, n) {
      var parts = edgeEls[id], path = parts[0];
      parts.forEach(function (p) { p.classList.add('on'); });
      path.setAttribute('marker-end', 'url(#ah-' + s.kind + ')');
      nodeEls[E[id][0]].classList.add('on'); nodeEls[E[id][1]].classList.add('on');
      if (!reduce) {
        var L = path.getTotalLength();
        path.style.transition = 'none'; path.style.strokeDasharray = L + ' ' + L; path.style.strokeDashoffset = L;
        path.getBoundingClientRect();
        path.style.transition = 'stroke-dashoffset .55s linear ' + (n * 0.5) + 's, opacity .3s, stroke .3s'; path.style.strokeDashoffset = '0';
      }
    });
    var badge = document.getElementById('badge'); badge.textContent = s.id === 'All' ? '∑' : s.id === 'GHG' ? 'CO₂' : s.id; badge.className = 'badge ' + s.kind;
    document.getElementById('capTitle').textContent = s.title; document.getElementById('capText').textContent = s.text;
    Array.prototype.forEach.call(stepsBox.children, function (b, j) { b.setAttribute('aria-pressed', j === cur ? 'true' : 'false'); });
  }
  function stop() { if (timer) { clearTimeout(timer); timer = null; playBtn.textContent = 'Play'; } }
  playBtn.addEventListener('click', function () {
    if (timer) { stop(); return; }
    playBtn.textContent = 'Pause'; show(cur >= STEPS.length - 1 ? 1 : cur + 1);
    (function tick() { timer = setTimeout(function () { if (cur >= STEPS.length - 1) { stop(); return; } show(cur + 1); tick(); }, 4500 + STEPS[cur].edges.length * 500); })();
  });
  document.getElementById('next').addEventListener('click', function () { stop(); show(cur + 1); });
  document.getElementById('prev').addEventListener('click', function () { stop(); show(cur - 1); });
  show(0);
})();
