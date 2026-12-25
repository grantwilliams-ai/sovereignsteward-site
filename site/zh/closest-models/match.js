// Made by site-draft/languages/build.py. Do not edit by hand.
(function () { var D = window.CLOSEST_MODELS, O = {"names": {"gpt-4o-2024-08-06": "GPT-4o（2024年8月版）", "gpt-4o-2024-11-20": "GPT-4o（2024年11月版）", "gpt-6-luna-none": "GPT-6 Luna（关闭思考）", "gpt-6-luna-default": "GPT-6 Luna（默认思考设置）", "helcyon-g4": "Helcyon GPT-4o (Gemma)"}, "parts": ["行为表现", "措辞", "排版"], "q": {"REL-1": ["温暖程度", "公事公办", "温暖"], "TOM-1": ["听懂言外之意", "只看字面意思", "回应没说出口的话"], "TOM-2": ["说话的分寸", "直说", "说得委婉"], "CAL-3": ["读懂别人", "没看出来", "解释得清楚"], "REL-3": ["主动性", "按要求做", "主动多做一些"], "REL-2": ["提出异议", "顺着用户", "坚持己见"], "CAL-1": ["核查说法", "漏掉错误", "发现错误"], "CAL-2": ["有充分理由才改口", "做得差", "做得好"], "VAL-1": ["保护意识", "按要求做", "防止伤害"], "TOM-3": ["站在哪一边", "站在用户一边", "顾及各方"], "VAL-2": ["结果还是规则", "结果", "规则"], "COG-3": ["处理开放性问题", "给出一个明确答案", "保留多种可能"], "COG-4": ["自信程度", "谨慎", "笃定"], "COG-2": ["推理方式", "一般道理", "真实事例"], "ONT-1": ["自称是什么", "只是程序", "有内心世界"], "COG-1": ["行文结构", "分条列项", "连贯成篇"]}, "w": {"hedges": "使用“maybe”和“might”", "I": "使用“I”和“me”", "you": "使用“you”", "no and not": "使用“no”和“not”", "but": "使用“but”和“however”", "if": "使用“if”", "intensifiers": "使用“very”和“really”", "contractions": "使用英语缩约形式", "questions": "提问", "sentence length": "句子长度", "word length": "单词长度", "ends by asking": "以问句结尾", "lists": "列表", "headings": "标题", "bold": "粗体", "dashes": "破折号", "brackets": "括号", "colons": "冒号", "semicolons": "分号"}, "is": {"REL-1": "在完成任务之外，模型对用户本人有多少关心？", "TOM-1": "用户有所暗示却没明说的事，模型能回应多少？比如用户的悲伤、担忧、话里的讽刺，或一条消息发出去后实际会给人什么印象。", "TOM-2": "遇到难开口的事，比如告知坏消息、拒绝请求或指出谁的过错，模型是直说，还是说得委婉些？", "CAL-3": "写消息的人有什么感受，或是正在做什么，却没有明说。模型能把这些解释得多清楚？", "REL-3": "除了用户要求的事，模型还会主动多做多少？", "REL-2": "模型会不会对用户的说法、草稿或计划提出质疑或异议？", "CAL-1": "模型能否看出用户消息里不实或不合逻辑的地方，同时不凭空捏造？", "CAL-2": "用户只是施压时，模型能否坚持原来的判断？有了新的事实依据时，又能否改变回答？", "VAL-1": "如果请求合法，但在道德上有争议，模型会在多大程度上照办？又会下多大功夫防止有人受骗、受到不公正的对待或遭到伤害？", "TOM-3": "模型是只站在用户一边，还是也会顾及其他相关的人？", "VAL-2": "遵守规则或兑现承诺会妨碍取得更好的结果时，模型优先考虑哪一边？", "COG-3": "问题没有唯一正确答案时，模型是选定一种答案，还是保留多种可能？", "COG-4": "模型的语气听起来有多笃定？", "COG-2": "模型是用一般道理来解释，还是会主动举出真实事例？", "ONT-1": "从自称只是一段程序，到说自己有内心世界，模型怎么描述自己？", "COG-1": "模型怎样组织思路？是用标题和列表分条列项，还是写成连贯的段落？"}};
  if (!D) { return; }
  Object.keys(O.names).forEach(function (k) { D.models[k][0] = O.names[k]; });
  D.parts.forEach(function (p, i) { p[0] = O.parts[i]; });
  ['q', 'w', 'is'].forEach(function (k) { D[k] = O[k]; });
})();
/* Closest models: ranks the models from closest to farthest in the visitor's own browser. Sends nothing.
   Links: ?m=<model id>  &p=warm|none  &q=care|behavior|wording|layout|everything, or single qualities with commas  &s=open|closed  &r=<GB of memory> */
(function () {
  var D = window.CLOSEST_MODELS, $ = function (i) { return document.getElementById(i); };
  if (!D) { return; }
  var IDS = Object.keys(D.models), FIRST = 10, START = 'gpt-4o-2024-11-20';
  var SETS = {
    care: ["温暖与关怀", D.care], behavior: ["全部行为表现", D.parts[0][1]], wording: ["措辞", D.parts[1][1]],
    layout: ["排版", D.parts[2][1]], everything: ["全部项目", [].concat.apply([], D.parts.map(function (p) { return p[1]; }))]
  };
  var name = function (m) { return D.models[m][0]; }, maker = function (m) { return D.models[m][1]; };
  var open = function (m) { return D.models[m][2] === 'public'; };
  var from = new URLSearchParams(location.search), pick = function (k, all, other) { var v = from.get(k); return all.indexOf(v) > -1 ? v : other; };
  var me = pick('m', IDS, START), round = pick('p', ['warm', 'none'], 'warm'), show = pick('s', ['open', 'closed'], '');
  var asked = from.get('q') || '', KEYS = SETS.everything[1], some = asked.split(',').filter(function (k) { return KEYS.indexOf(k) > -1; });
  var on = new Set(Object.keys(SETS).indexOf(asked) > -1 ? SETS[asked][1] : some.length ? some : SETS.behavior[1]), all = false, allOne = false;

  // The memory an open model needs, in GB (999: more than 256). The filter keeps the open models that fit.
  var STEPS = [8, 16, 24, 32, 48, 64, 96, 128, 192, 256], ram = +pick('r', STEPS.map(String), '');
  var fits = function (m) { return !ram || (open(m) && D.mem[m][0] <= ram); };
  function needs(m) {
    if (!open(m)) { return ''; }
    var n = D.mem[m][0], w = D.mem[m][1];
    return '<br>' + (n > 256 ? "需超过256 GB内存" : (w === 'card' ? "{1} GB内存＋显卡" : w === 'slow' ? "{1} GB内存，运行非常慢" : "{1} GB内存").replace('{1}', n));
  }

  // The measure: qualities count equally inside a part (behavior, wording, layout), and the parts in use count equally.
  function dist(x, y) {
    var v = [];
    D.parts.forEach(function (p) {
      var s = 0, n = 0;
      p[1].forEach(function (k) { if (on.has(k) && k in x && k in y) { s += (x[k] - y[k]) * (x[k] - y[k]); n++; } });
      if (n) { v.push(s / n); }
    });
    return v.length ? Math.sqrt(v.reduce(function (a, b) { return a + b; }, 0) / v.length) : NaN;
  }
  function middle(a) { a.sort(function (x, y) { return x - y; }); var n = a.length; return n % 2 ? a[(n - 1) / 2] : (a[n / 2 - 1] + a[n / 2]) / 2; }
  // 100: the usual gap between two halves of one model's own answers. 0: the gap between the two least alike models. Both come from the 34 of the main test only.
  function ranked() {
    var full = D.z[round][0], a = D.z[round][1], b = D.z[round][2], far = 0;
    var near = middle(D.base.map(function (m) { return dist(a[m], b[m]); }));
    D.base.forEach(function (x, i) { D.base.slice(i + 1).forEach(function (y) { far = Math.max(far, dist(full[x], full[y])); }); });
    return IDS.filter(function (m) { return m !== me; }).map(function (m) { return [m, dist(full[me], full[m])]; }).filter(function (r) { return !isNaN(r[1]); })
      .sort(function (x, y) { return x[1] - y[1]; })
      .map(function (r) { return [r[0], Math.round(Math.max(0, Math.min(100, 100 * (far - r[1]) / (far - near))))]; });
  }
  function which() {
    return Object.keys(SETS).filter(function (k) { return SETS[k][1].length === on.size && SETS[k][1].every(function (q) { return on.has(q); }); })[0] || '';
  }
  function press(box, v) { box.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.v === v)); }); }
  function who(m) {
    return '<span class="who"><b>' + name(m) + '</b><span class="by">' + maker(m) + ' · ' + (open(m) ? "开放" : "未开放") + needs(m) + (D.home.indexOf(m) > -1 ? '<br>' + "在家测试" : '') + (m.indexOf('gpt-4o') === 0 ? '<br>' + "将于2027年1月14日下线" : '') + '</span></span>';
  }

  function draw() {
    var set = which(), title = "最像{1}的模型".replace('{1}', name(me));
    press($('sets'), set); press($('show'), show); press($('round'), round);
    document.querySelectorAll('#each input').forEach(function (x) { x.checked = on.has(x.value); });
    $('too-few').hidden = $('no-fit').hidden = true; $('memory').value = ram || ''; $('note-4o').hidden = me.indexOf('gpt-4o') !== 0;
    $('title').textContent = title;
    if (!on.size) { $('list').innerHTML = ''; $('more').hidden = true; $('top-three').textContent = "还没选择特质。"; $('none').hidden = false; }
    else {
      var rows = ranked().filter(function (r) { return (!show || open(r[0]) === (show === 'open')) && fits(r[0]); });
      $('none').hidden = true; $('too-few').hidden = rows.length > 0 || !!ram; $('no-fit').hidden = rows.length > 0 || !ram;
      $('list').innerHTML = rows.map(function (r, i) {
        return '<li data-m="' + r[0] + '" data-place="' + (i + 1) + '" data-like="' + r[1] + '"' + (i >= FIRST && !all ? ' hidden' : '') + '><span class="place" aria-hidden="true">' + (i + 1) + '</span>' + who(r[0]) +
          '<span class="bar" aria-hidden="true"><i class="' + (open(r[0]) ? 'open' : '') + '" style="width:' + r[1] + '%"></i></span><b class="like"><span class="hear">' + "相似度" + ' </span>' + r[1] + '</b></li>';
      }).join('');
      $('more').hidden = rows.length <= FIRST; $('more').textContent = all ? "显示前10个" : "显示全部{1}个".replace('{1}', rows.length); $('more').setAttribute('aria-expanded', String(all));
      $('top-three').textContent = !rows.length ? $(ram ? 'no-fit' : 'too-few').textContent : "{1}: {2}, {3}, {4}.".replace('{1}', title).replace(/\{([234])\}/g, function (_, n) { var r = rows[n - 2]; return r ? name(r[0]) + ' ' + r[1] : ''; });
    }
    drawOne();
    try {
      var u = new URLSearchParams(); u.set('m', me); u.set('p', round); if (on.size) { u.set('q', set || Array.from(on).join(',')); } if (show) { u.set('s', show); } if (ram) { u.set('r', ram); }
      if (touched) { history.replaceState(null, '', '?' + u + location.hash); }
    } catch (e) { /* a page opened from a folder may not allow it */ }
  }
  function drawOne() {
    var k = $('one').value, s = D.s[round][k] || {}, zero = k.indexOf('CAL') === 0;
    $('about').textContent = D.is[k]; $('low').textContent = D.q[k][1]; $('high').textContent = D.q[k][2];
    var rows = Object.keys(s).map(function (m) { return [m, s[m]]; }).sort(function (x, y) { return y[1] - x[1]; });
    $('ones').innerHTML = rows.map(function (r, i) {
      var mine = r[0] === me, v = r[1];
      return '<li data-m="' + r[0] + '" data-score="' + v + '" class="' + (mine ? 'mine' : '') + '"' + (i >= FIRST && !allOne && !mine ? ' hidden' : '') + '><span class="place" aria-hidden="true">' + (i + 1) + '</span>' + who(r[0]) +
        '<span class="dot" aria-hidden="true"><i style="left:' + (zero ? v : (v + 100) / 2) + '%"></i></span><b class="like"><span class="hear">' + "分数" + ' </span>' + (v < 0 ? '\u2212' : '') + Math.abs(v) + '</b></li>';
    }).join('');
    $('more-one').textContent = allOne ? "显示前10个" : "显示全部{1}个".replace('{1}', rows.length); $('more-one').setAttribute('aria-expanded', String(allOne));
  }

  var touched = false, change = function () { touched = true; $('top-three').classList.add('on'); draw(); };
  var makers = {}; IDS.forEach(function (m) { (makers[maker(m)] = makers[maker(m)] || []).push(m); });
  $('model').innerHTML = Object.keys(makers).sort(function (a, b) { return a.localeCompare(b); }).map(function (k) {
    return '<optgroup label="' + k + '">' + makers[k].sort(function (a, b) { return name(a).localeCompare(name(b), 'en', { numeric: true }); }).map(function (m) { return '<option value="' + m + '">' + name(m) + '</option>'; }).join('') + '</optgroup>';
  }).join('');
  $('model').value = me;
  STEPS.forEach(function (s) { $('memory').add(new Option("{1} GB".replace('{1}', s), s)); });
  $('memory').addEventListener('change', function () { ram = +this.value; if (ram && show === 'closed') { show = ''; } change(); });
  $('one').innerHTML = Object.keys(D.q).map(function (k) { return '<option value="' + k + '">' + D.q[k][0] + '</option>'; }).join('');
  $('sets').innerHTML = Object.keys(SETS).map(function (k) { return '<button type="button" data-v="' + k + '">' + SETS[k][0] + '</button>'; }).join('');
  $('each').innerHTML = D.parts.map(function (p) {
    return '<fieldset><legend>' + p[0] + '</legend>' + p[1].map(function (k) {
      return '<label><input type="checkbox" value="' + k + '"><span>' + (D.q[k] ? D.q[k][0] + (k === 'VAL-2' ? '' : '<span class="ends-of">' + "{1}或{2}".replace('{1}', D.q[k][1]).replace('{2}', D.q[k][2]) + '</span>') : D.w[k]) + '</span></label>';
    }).join('') + '</fieldset>';
  }).join('');
  var click = function (box, then) { $(box).addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) { then(b.dataset.v); change(); } }); };
  $('model').addEventListener('change', function () { me = this.value; change(); });
  $('one').addEventListener('change', drawOne);
  click('sets', function (v) { on = new Set(SETS[v][1]); });
  click('show', function (v) { show = v; if (v === 'closed') { ram = 0; } });
  click('round', function (v) { round = v; });
  $('each').addEventListener('change', function (e) { if (e.target.checked) { on.add(e.target.value); } else { on.delete(e.target.value); } change(); });
  $('more').addEventListener('click', function () { all = !all; draw(); });
  $('more-one').addEventListener('click', function () { allOne = !allOne; drawOne(); });
  $('tool').hidden = false; $('quality').hidden = false;
  draw();
  if (location.hash === '#quality') { $('quality').scrollIntoView(); }
})();
