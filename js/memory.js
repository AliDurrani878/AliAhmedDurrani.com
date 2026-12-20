(function () {
  var NS = 'http://www.w3.org/2000/svg';
  var N = {
    RCG: [651, 45, 'Reduced career', 'growth'], LR: [389, 142, 'Lack of reward'], LM: [244, 300, 'Loss of motivation', 'and loyalty'], KF: [532, 281, 'Knowledge', 'fragmentation'],
    GT: [772, 291, 'Gap in technological', 'repository of information'], AD: [948, 245, 'Acceptance of', 'digitalization'], JI: [1066, 161, 'Job insecurity'], NK: [807, 463, 'Need for', 'knowledge transfer'],
    IML: [605, 556, 'INSTITUTIONAL', 'MEMORY LOSS'], GTK: [886, 578, 'Gap in training and', 'knowledge transfer'], WS: [1123, 632, 'Workforce', 'stress'], EH: [421, 584, 'External hiring', '(fresh)'],
    GS: [708, 653, 'Gap in skill'], OE: [650, 758, 'Operational', 'efficiency'], NLC: [942, 721, 'Need for', 'learning culture'], RCE: [840, 866, 'Retiree / consultant', 'engagement'],
    ETR: [339, 760, 'Employee', 'turnover rate'], AI: [116, 672, 'Automation and', 'Industry 4.0'], GWS: [124, 803, 'Global workforce', 'shifts'], CRM: [181, 892, 'Corporate restructuring', 'and mergers']
  };
  // id: [from, to, sign, curvature, delay, thin]
  var E = {
    m1: ['IML', 'KF', '+', -45], m2: ['KF', 'IML', '+', -12, 0, 1], m3: ['KF', 'GT', '+', -15], m4: ['GT', 'NK', '+', -20], m5: ['NK', 'IML', '+', 0],
    m6: ['NK', 'GTK', '+', 22], m7: ['GTK', 'NK', '+', 22], m8: ['GTK', 'IML', '+', 8, 1], m9: ['IML', 'GS', '+', -15], m10: ['GS', 'OE', '−', -12, 1],
    m11: ['OE', 'ETR', '−', -45, 1], m12: ['ETR', 'EH', '+', -25], m13: ['EH', 'IML', '+', -12], m14: ['OE', 'NLC', '−', 18, 1], m15: ['NLC', 'GTK', '+', 18],
    m16: ['GTK', 'WS', '+', -12], m17: ['WS', 'NLC', '+', 0], m18: ['WS', 'JI', '+', 55, 1], m19: ['JI', 'KF', '+', 110, 1], m20: ['JI', 'RCG', '+', 35],
    m21: ['RCG', 'LR', '+', 25], m22: ['LR', 'LM', '+', 10, 1], m23: ['LM', 'ETR', '+', 70], m24: ['ETR', 'KF', '+', -70, 0, 1], m25: ['WS', 'ETR', '+', -260, 1],
    m26: ['NLC', 'RCE', '+', -30], m27: ['RCE', 'IML', '−', -75], m28: ['GTK', 'AD', '+', 70, 1], m29: ['AD', 'KF', '−', 85], m30: ['AI', 'ETR', '+', 0],
    m31: ['GWS', 'ETR', '+', -10], m32: ['CRM', 'ETR', '+', 15]
  };
  var MARKS = { R4: [440, 215], R1: [668, 400], B2: [905, 365], R3: [1050, 320], R2: [500, 672], B1: [800, 800] };
  var STEPS = [
    { id: 'All', kind: 'N', title: 'The whole system', text: 'Twenty variables, four reinforcing loops and two balancing loops. Press Play, or pick a loop, to see them one at a time.', edges: [] },
    { id: 'R1', kind: 'R', title: 'Knowledge fragmentation', text: 'When a mill loses memory, what is left gets scattered across desks and drawers. The official records fall behind, the need to hand knowledge over grows, and more is lost. Surveyed practitioners in agreement: 100%.', edges: ['m1', 'm3', 'm4', 'm5'] },
    { id: 'R2', kind: 'R', title: 'Employee turnover', text: 'Lost know-how widens the skills gap and hurts operations. People leave. New hires arrive without the history, and more memory goes. Agreement: 100%.', edges: ['m9', 'm10', 'm11', 'm12', 'm13'] },
    { id: 'R3', kind: 'R', title: 'Workforce stress and job insecurity', text: 'Poor operations expose a training gap. Stress builds, people feel insecure in their jobs, and knowledge fragments further. Agreement: 100%.', edges: ['m9', 'm10', 'm14', 'm15', 'm16', 'm18', 'm19', 'm2'] },
    { id: 'R4', kind: 'R', title: 'Lack of reward and loss of motivation', text: 'Job insecurity stalls careers. Rewards dry up, motivation falls, more people leave, and their replacements start from zero. Agreement: 77%.', edges: ['m9', 'm10', 'm14', 'm15', 'm16', 'm18', 'm20', 'm21', 'm22', 'm23', 'm12', 'm13'] },
    { id: 'B1', kind: 'B', title: 'Retiree engagement', text: 'The same pressure creates a need for a learning culture. Bringing retirees and consultants back restores some of what was lost. Agreement: 100%.', edges: ['m9', 'm10', 'm14', 'm26', 'm27'] },
    { id: 'B2', kind: 'B', title: 'Learning culture and digitalization', text: 'The training gap pushes the organisation to accept digital tools. They pull scattered knowledge together and slow the loss, after a delay. Agreement: 84%.', edges: ['m9', 'm10', 'm14', 'm15', 'm28', 'm29', 'm2'] },
    { id: 'EXT', kind: 'N', title: 'Pressure from outside', text: 'Automation, global workforce shifts, and corporate restructuring and mergers all push turnover up from outside the mill.', edges: ['m30', 'm31', 'm32'] }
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
    var b = document.createElement('button'); b.type = 'button'; b.textContent = s.id === 'All' ? 'Whole system' : s.id === 'EXT' ? 'Outside pressures' : s.id + ' · ' + s.title;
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
    var badge = document.getElementById('badge'); badge.textContent = s.id === 'All' ? '∑' : s.id === 'EXT' ? '→' : s.id; badge.className = 'badge ' + s.kind;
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
