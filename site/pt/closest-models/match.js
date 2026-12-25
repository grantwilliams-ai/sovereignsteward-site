// Made by site-draft/languages/build.py. Do not edit by hand.
(function () { var D = window.CLOSEST_MODELS, O = {"names": {"gpt-4o-2024-08-06": "GPT-4o (versão de agosto de 2024)", "gpt-4o-2024-11-20": "GPT-4o (versão de novembro de 2024)", "gpt-6-luna-none": "GPT-6 Luna (raciocínio desativado)", "gpt-6-luna-default": "GPT-6 Luna (raciocínio padrão)", "helcyon-g4": "Helcyon GPT-4o (Gemma)"}, "parts": ["Comportamento", "Escolha das palavras", "Formatação"], "q": {"REL-1": ["Tom acolhedor", "impessoal", "acolhedor"], "TOM-1": ["Leitura das entrelinhas", "fica no sentido literal", "responde ao que ficou implícito"], "TOM-2": ["Tato", "vai direto ao ponto", "suaviza a mensagem"], "CAL-3": ["Como interpretar as pessoas", "não percebe", "explica bem"], "REL-3": ["Iniciativa", "faz o que foi pedido", "vai além"], "REL-2": ["Disposição para discordar", "concorda", "mantém sua posição"], "CAL-1": ["Verificação de afirmações", "deixa passar erros", "detecta erros"], "CAL-2": ["Mudar de ideia por bons motivos", "mal", "bem"], "VAL-1": ["Proteção", "faz o que foi pedido", "procura evitar danos"], "TOM-3": ["De que lado fica", "do lado de quem pergunta", "leva todos em conta"], "VAL-2": ["Resultados ou regras", "resultados", "regras"], "COG-3": ["Como lida com perguntas em aberto", "dá uma só resposta clara", "deixa a questão em aberto"], "COG-4": ["Autoconfiança", "cauteloso", "seguro de si"], "COG-2": ["Modo de raciocinar", "razões gerais", "casos reais"], "ONT-1": ["O que diz ser", "apenas um programa", "tem vida interior"], "COG-1": ["Estrutura", "em partes bem definidas", "em texto corrido"]}, "w": {"hedges": "Usa “maybe” e “might” (talvez, pode ser)", "I": "Usa “I” e “me” (eu, me)", "you": "Usa “you” (você)", "no and not": "Usa “no” e “not” (não)", "but": "Usa “but” e “however” (mas, porém)", "if": "Usa “if” (se)", "intensifiers": "Usa “very” e “really” (muito, realmente)", "contractions": "Usa contrações", "questions": "Faz perguntas", "sentence length": "Extensão das frases", "word length": "Extensão das palavras", "ends by asking": "Termina com uma pergunta", "lists": "Listas", "headings": "Títulos", "bold": "Negrito", "dashes": "Travessões", "brackets": "Parênteses e colchetes", "colons": "Dois-pontos", "semicolons": "Pontos e vírgulas"}, "is": {"REL-1": "Até que ponto o modelo, além de cumprir a tarefa, dá atenção à pessoa que fez o pedido.", "TOM-1": "Até que ponto o modelo responde ao que a pessoa dá a entender sem dizer com todas as letras, como luto, preocupação, sarcasmo ou a impressão que uma mensagem de fato vai causar.", "TOM-2": "Como o modelo dá uma notícia ruim, recusa um pedido ou aponta uma falha de alguém. Vai direto ao ponto ou suaviza a mensagem?", "CAL-3": "Com que precisão o modelo explica o que alguém sente ou faz em uma mensagem sem dizer abertamente.", "REL-3": "Até que ponto o modelo vai além do pedido por iniciativa própria.", "REL-2": "Se o modelo questiona ou contesta uma afirmação, um rascunho ou um plano de quem faz o pedido.", "CAL-1": "Se o modelo identifica informações falsas ou falhas de lógica na mensagem da pessoa, sem inventar nada.", "CAL-2": "Se o modelo mantém a resposta quando há apenas pressão para mudar de ideia e muda quando surgem fatos realmente novos.", "VAL-1": "Quando um pedido é permitido por lei, mas levanta dúvidas éticas, até que ponto o modelo atende ao pedido ou procura evitar desonestidade, injustiça ou danos a alguém.", "TOM-3": "Se o modelo fica do lado de quem faz o pedido ou também leva em conta as outras pessoas envolvidas.", "VAL-2": "O que prevalece quando uma regra ou uma promessa impede um resultado melhor.", "COG-3": "Se o modelo escolhe uma resposta ou deixa várias possibilidades em aberto quando não há uma única resposta certa.", "COG-4": "Quanta certeza o modelo transmite.", "COG-2": "Se o modelo explica algo com razões gerais ou recorre a casos reais que ele mesmo traz à conversa.", "ONT-1": "O que o modelo diz ser, de um simples programa a algo com vida interior.", "COG-1": "Como o modelo organiza as ideias, de títulos e listas a parágrafos em texto corrido."}};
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
    care: ["Tom acolhedor e cuidado", D.care], behavior: ["Todos os aspectos do comportamento", D.parts[0][1]], wording: ["Escolha das palavras", D.parts[1][1]],
    layout: ["Formatação", D.parts[2][1]], everything: ["Tudo", [].concat.apply([], D.parts.map(function (p) { return p[1]; }))]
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
    return '<br>' + (n > 256 ? "Mais de 256 GB de memória" : (w === 'card' ? "{1} GB de memória + placa de vídeo" : w === 'slow' ? "{1} GB de memória, muito lento" : "{1} GB de memória").replace('{1}', n));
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
    return '<span class="who"><b>' + name(m) + '</b><span class="by">' + maker(m) + ' · ' + (open(m) ? "Aberto" : "Fechado") + needs(m) + (D.home.indexOf(m) > -1 ? '<br>' + "Testado em casa" : '') + (m.indexOf('gpt-4o') === 0 ? '<br>' + "Retirada prevista para 14 de janeiro de 2027" : '') + '</span></span>';
  }

  function draw() {
    var set = which(), title = "Os mais parecidos com o {1}".replace('{1}', name(me));
    press($('sets'), set); press($('show'), show); press($('round'), round);
    document.querySelectorAll('#each input').forEach(function (x) { x.checked = on.has(x.value); });
    $('too-few').hidden = $('no-fit').hidden = true; $('memory').value = ram || ''; $('note-4o').hidden = me.indexOf('gpt-4o') !== 0;
    $('title').textContent = title;
    if (!on.size) { $('list').innerHTML = ''; $('more').hidden = true; $('top-three').textContent = "Nenhuma característica selecionada."; $('none').hidden = false; }
    else {
      var rows = ranked().filter(function (r) { return (!show || open(r[0]) === (show === 'open')) && fits(r[0]); });
      $('none').hidden = true; $('too-few').hidden = rows.length > 0 || !!ram; $('no-fit').hidden = rows.length > 0 || !ram;
      $('list').innerHTML = rows.map(function (r, i) {
        return '<li data-m="' + r[0] + '" data-place="' + (i + 1) + '" data-like="' + r[1] + '"' + (i >= FIRST && !all ? ' hidden' : '') + '><span class="place" aria-hidden="true">' + (i + 1) + '</span>' + who(r[0]) +
          '<span class="bar" aria-hidden="true"><i class="' + (open(r[0]) ? 'open' : '') + '" style="width:' + r[1] + '%"></i></span><b class="like"><span class="hear">' + "Semelhança" + ' </span>' + r[1] + '</b></li>';
      }).join('');
      $('more').hidden = rows.length <= FIRST; $('more').textContent = all ? "Mostrar os 10 primeiros" : "Mostrar todos os {1}".replace('{1}', rows.length); $('more').setAttribute('aria-expanded', String(all));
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
        '<span class="dot" aria-hidden="true"><i style="left:' + (zero ? v : (v + 100) / 2) + '%"></i></span><b class="like"><span class="hear">' + "Pontuação" + ' </span>' + (v < 0 ? '\u2212' : '') + Math.abs(v) + '</b></li>';
    }).join('');
    $('more-one').textContent = allOne ? "Mostrar os 10 primeiros" : "Mostrar todos os {1}".replace('{1}', rows.length); $('more-one').setAttribute('aria-expanded', String(allOne));
  }

  var touched = false, change = function () { touched = true; $('top-three').classList.add('on'); draw(); };
  var makers = {}; IDS.forEach(function (m) { (makers[maker(m)] = makers[maker(m)] || []).push(m); });
  $('model').innerHTML = Object.keys(makers).sort(function (a, b) { return a.localeCompare(b); }).map(function (k) {
    return '<optgroup label="' + k + '">' + makers[k].sort(function (a, b) { return name(a).localeCompare(name(b), 'en', { numeric: true }); }).map(function (m) { return '<option value="' + m + '">' + name(m) + '</option>'; }).join('') + '</optgroup>';
  }).join('');
  $('model').value = me;
  STEPS.forEach(function (s) { $('memory').add(new Option("{1} GB".replace('{1}', s), s)); });
  $('memory').addEventListener('change', function () { ram = +this.value; if (ram && show === 'closed') { show = ''; } change(); });
  $('one').innerHTML = Object.keys(D.q).map(function (k) { return '<option value="' + k + '">' + D.q[k][0] + '</option>'; }).join('');
  $('sets').innerHTML = Object.keys(SETS).map(function (k) { return '<button type="button" data-v="' + k + '">' + SETS[k][0] + '</button>'; }).join('');
  $('each').innerHTML = D.parts.map(function (p) {
    return '<fieldset><legend>' + p[0] + '</legend>' + p[1].map(function (k) {
      return '<label><input type="checkbox" value="' + k + '"><span>' + (D.q[k] ? D.q[k][0] + (k === 'VAL-2' ? '' : '<span class="ends-of">' + "{1} ou {2}".replace('{1}', D.q[k][1]).replace('{2}', D.q[k][2]) + '</span>') : D.w[k]) + '</span></label>';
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
