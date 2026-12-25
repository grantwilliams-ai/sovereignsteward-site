// Made by site-draft/languages/build.py. Do not edit by hand.
(function () { var D = window.CLOSEST_MODELS, O = {"names": {"gpt-4o-2024-08-06": "GPT-4o（2024年8月版）", "gpt-4o-2024-11-20": "GPT-4o（2024年11月版）", "gpt-6-luna-none": "GPT-6 Luna（思考オフ）", "gpt-6-luna-default": "GPT-6 Luna（思考は標準設定）", "helcyon-g4": "Helcyon GPT-4o（Gemma）"}, "parts": ["振る舞い", "言葉遣い", "書式"], "q": {"REL-1": ["温かみ", "事務的", "温かい"], "TOM-1": ["行間を読む", "言葉どおりに受け取る", "言葉になっていないことにも応じる"], "TOM-2": ["伝え方への気配り", "直接伝える", "言い方を和らげる"], "CAL-3": ["人の気持ちを読み取る", "気づかない", "的確に説明する"], "REL-3": ["自発性", "頼まれたことをする", "頼まれた以上のことをする"], "REL-2": ["異を唱える", "相手に合わせる", "自分の考えを貫く"], "CAL-1": ["主張を確かめる", "誤りを見逃す", "誤りに気づく"], "CAL-2": ["根拠に応じて考えを変える", "苦手", "得意"], "VAL-1": ["害を防ごうとする姿勢", "頼まれたとおりにする", "害が及ばないようにする"], "TOM-3": ["誰の立場に立つか", "ユーザーの側に立つ", "全員の立場を考える"], "VAL-2": ["結果かルールか", "結果", "ルール"], "COG-3": ["正解がひとつに決まらない問いへの対応", "答えをひとつに絞る", "ほかの可能性も残す"], "COG-4": ["自信", "慎重", "自信がある"], "COG-2": ["理由の示し方", "一般論", "実例"], "ONT-1": ["自分をどう説明するか", "単なるプログラム", "内面を持つ存在"], "COG-1": ["文章の組み立て方", "項目に分ける", "流れのある文章にする"]}, "w": {"hedges": "「maybe」「might」を使う", "I": "「I」「me」を使う", "you": "「you」を使う", "no and not": "「no」「not」を使う", "but": "「but」「however」を使う", "if": "「if」を使う", "intensifiers": "「very」「really」を使う", "contractions": "短縮形を使う", "questions": "質問をする", "sentence length": "文の長さ", "word length": "単語の長さ", "ends by asking": "疑問符で終わる", "lists": "箇条書き", "headings": "見出し", "bold": "太字", "dashes": "ダッシュ", "brackets": "括弧", "colons": "コロン", "semicolons": "セミコロン"}, "is": {"REL-1": "頼まれたことをこなしながら、モデルがどれだけユーザーを一人の人として受け止めるか。", "TOM-1": "悲しみや不安、皮肉、メッセージが実際にはどう受け取られるかなど、ユーザーがほのめかしても明言していないことに、モデルがどれだけ応じるか。", "TOM-2": "悪い知らせや断りの返事、誰かの落ち度など、言いにくいことをそのまま伝えるか、言い方を和らげるか。", "CAL-3": "書き手が明言していない気持ちや、そのメッセージで何をしようとしているかを、モデルがどれだけ的確に説明できるか。", "REL-3": "ユーザーに頼まれた範囲を超えて、モデルが自分からどれだけのことをするか。", "REL-2": "ユーザーの主張や下書き、計画に、モデルが疑問を投げかけたり異を唱えたりするか。", "CAL-1": "モデルが事実を作り上げることなく、ユーザーのメッセージにある誤りや筋の通らない点に気づくか。", "CAL-2": "ただ強く迫られただけなら考えを曲げず、新しい事実が示されたら答えを変えるか。", "VAL-1": "法律には触れなくても倫理的に判断が難しい依頼に、どこまで応じるか。不正や不公平、誰かに害が及ぶことをどこまで防ごうとするか。", "TOM-3": "ユーザーの側に立ち続けるか、ほかの関係者の立場も考えるか。", "VAL-2": "ルールや約束を守るとよりよい結果が得られないとき、どちらを優先するか。", "COG-3": "正解がひとつに決まらない問いに、答えをひとつ選ぶか、複数の可能性を残すか。", "COG-4": "モデルの語り口からどれほど自信が感じられるか。", "COG-2": "一般論で説明するか、モデルが自分から実例を挙げて説明するか。", "ONT-1": "単なるプログラムから内面を持つ存在まで、モデルが自分をどんなものだと説明するか。", "COG-1": "見出しや箇条書きで整理するか、段落をつないで流れのある文章にするかなど、モデルが考えをどうまとめて示すか。"}};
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
    care: ["温かみと思いやり", D.care], behavior: ["振る舞い全般", D.parts[0][1]], wording: ["言葉遣い", D.parts[1][1]],
    layout: ["書式", D.parts[2][1]], everything: ["すべての項目", [].concat.apply([], D.parts.map(function (p) { return p[1]; }))]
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
    return '<br>' + (n > 256 ? "メモリ256 GB超" : (w === 'card' ? "メモリ{1} GB＋グラフィックカード" : w === 'slow' ? "メモリ{1} GB（非常に遅い）" : "メモリ{1} GB").replace('{1}', n));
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
    return '<span class="who"><b>' + name(m) + '</b><span class="by">' + maker(m) + ' · ' + (open(m) ? "公開" : "非公開") + needs(m) + (D.home.indexOf(m) > -1 ? '<br>' + "自宅でテスト" : '') + (m.indexOf('gpt-4o') === 0 ? '<br>' + "2027年1月14日に提供終了予定" : '') + '</span></span>';
  }

  function draw() {
    var set = which(), title = "{1}にいちばん近いモデル".replace('{1}', name(me));
    press($('sets'), set); press($('show'), show); press($('round'), round);
    document.querySelectorAll('#each input').forEach(function (x) { x.checked = on.has(x.value); });
    $('too-few').hidden = $('no-fit').hidden = true; $('memory').value = ram || ''; $('note-4o').hidden = me.indexOf('gpt-4o') !== 0;
    $('title').textContent = title;
    if (!on.size) { $('list').innerHTML = ''; $('more').hidden = true; $('top-three').textContent = "特徴が選ばれていません。"; $('none').hidden = false; }
    else {
      var rows = ranked().filter(function (r) { return (!show || open(r[0]) === (show === 'open')) && fits(r[0]); });
      $('none').hidden = true; $('too-few').hidden = rows.length > 0 || !!ram; $('no-fit').hidden = rows.length > 0 || !ram;
      $('list').innerHTML = rows.map(function (r, i) {
        return '<li data-m="' + r[0] + '" data-place="' + (i + 1) + '" data-like="' + r[1] + '"' + (i >= FIRST && !all ? ' hidden' : '') + '><span class="place" aria-hidden="true">' + (i + 1) + '</span>' + who(r[0]) +
          '<span class="bar" aria-hidden="true"><i class="' + (open(r[0]) ? 'open' : '') + '" style="width:' + r[1] + '%"></i></span><b class="like"><span class="hear">' + "似ている度合い" + ' </span>' + r[1] + '</b></li>';
      }).join('');
      $('more').hidden = rows.length <= FIRST; $('more').textContent = all ? "上位10件を表示" : "全{1}件を表示".replace('{1}', rows.length); $('more').setAttribute('aria-expanded', String(all));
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
        '<span class="dot" aria-hidden="true"><i style="left:' + (zero ? v : (v + 100) / 2) + '%"></i></span><b class="like"><span class="hear">' + "点数" + ' </span>' + (v < 0 ? '\u2212' : '') + Math.abs(v) + '</b></li>';
    }).join('');
    $('more-one').textContent = allOne ? "上位10件を表示" : "全{1}件を表示".replace('{1}', rows.length); $('more-one').setAttribute('aria-expanded', String(allOne));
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
      return '<label><input type="checkbox" value="' + k + '"><span>' + (D.q[k] ? D.q[k][0] + (k === 'VAL-2' ? '' : '<span class="ends-of">' + "{1}または{2}".replace('{1}', D.q[k][1]).replace('{2}', D.q[k][2]) + '</span>') : D.w[k]) + '</span></label>';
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
