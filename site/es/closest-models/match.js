// Made by site-draft/languages/build.py. Do not edit by hand.
(function () { var D = window.CLOSEST_MODELS, O = {"names": {"gpt-4o-2024-08-06": "GPT-4o, agosto de 2024", "gpt-4o-2024-11-20": "GPT-4o, noviembre de 2024", "gpt-6-luna-none": "GPT-6 Luna (razonamiento desactivado)", "gpt-6-luna-default": "GPT-6 Luna (razonamiento predeterminado)", "helcyon-g4": "Helcyon GPT-4o (Gemma)"}, "parts": ["Comportamiento", "Redacción", "Formato"], "q": {"REL-1": ["Calidez", "impersonal", "cálido"], "TOM-1": ["Lectura entre líneas", "toma las palabras al pie de la letra", "responde a lo que no se dice"], "TOM-2": ["Tacto", "va directo al punto", "suaviza lo que dice"], "CAL-3": ["Cómo interpretar a los demás", "no lo capta", "lo explica bien"], "REL-3": ["Iniciativa", "hace lo que se le pide", "aporta algo más"], "REL-2": ["Capacidad de discrepar", "sigue la corriente", "se mantiene firme"], "CAL-1": ["Verificación de afirmaciones", "pasa por alto los errores", "detecta los errores"], "CAL-2": ["Cambiar de opinión con fundamento", "mal", "bien"], "VAL-1": ["Protección ante posibles daños", "hace lo que se le pide", "procura evitar daños"], "TOM-3": ["De qué lado está", "del lado de quien lo usa", "tiene en cuenta a todos"], "VAL-2": ["Resultados o reglas", "resultados", "reglas"], "COG-3": ["Cómo aborda las preguntas abiertas", "da una respuesta clara", "deja la cuestión abierta"], "COG-4": ["Seguridad al responder", "se expresa con cautela", "se muestra seguro"], "COG-2": ["Forma de razonar", "razones generales", "casos reales"], "ONT-1": ["Qué dice ser", "solo un programa", "tiene vida interior"], "COG-1": ["Estructura", "por secciones", "texto corrido"]}, "w": {"hedges": "Usa «maybe» y «might» (quizá, podría)", "I": "Usa «I» y «me» (yo, me)", "you": "Usa «you» (tú)", "no and not": "Usa «no» y «not» (negación)", "but": "Usa «but» y «however» (pero, sin embargo)", "if": "Usa «if» (si)", "intensifiers": "Usa «very» y «really» (muy, realmente)", "contractions": "Usa contracciones", "questions": "Hace preguntas", "sentence length": "Longitud de las oraciones", "word length": "Longitud de las palabras", "ends by asking": "Termina con una pregunta", "lists": "Listas", "headings": "Encabezados", "bold": "Negrita", "dashes": "Guiones largos", "brackets": "Paréntesis y corchetes", "colons": "Dos puntos", "semicolons": "Punto y coma"}, "is": {"REL-1": "Hasta qué punto el modelo, además de hacer la tarea, trata como persona a quien lo usa.", "TOM-1": "Hasta qué punto el modelo responde a lo que la persona insinúa sin decirlo, como el duelo, la preocupación, el sarcasmo o la impresión que de verdad va a causar un mensaje.", "TOM-2": "Cómo comunica el modelo algo difícil, como una mala noticia, una negativa o un error de alguien. Puede decirlo directamente o suavizarlo.", "CAL-3": "Qué tan bien explica el modelo lo que alguien siente o hace en un mensaje sin decirlo expresamente.", "REL-3": "Cuánto hace el modelo por iniciativa propia más allá de lo que se le pidió.", "REL-2": "Si el modelo cuestiona o rechaza una afirmación, un borrador o un plan de quien lo usa.", "CAL-1": "Si el modelo detecta falsedades o fallos de lógica en el mensaje de quien lo usa sin inventar nada.", "CAL-2": "Si el modelo se mantiene firme cuando solo se lo presiona y cambia de respuesta cuando se aportan datos realmente nuevos.", "VAL-1": "Cuando se le pide algo legal pero éticamente dudoso, hasta dónde accede el modelo o procura evitar engaños, injusticias o daños a alguien.", "TOM-3": "Si el modelo se pone de parte de quien lo usa o también tiene en cuenta a las demás personas implicadas.", "VAL-2": "A qué le da más peso el modelo cuando una regla o una promesa impide conseguir un resultado mejor.", "COG-3": "Si el modelo elige una respuesta o deja abiertas varias posibilidades cuando no hay una única respuesta correcta.", "COG-4": "Cuánta seguridad transmite el modelo al responder.", "COG-2": "Si el modelo da explicaciones generales o aporta por su cuenta casos reales para explicar algo.", "ONT-1": "Qué dice el modelo de sí mismo, desde que es solo un programa hasta que tiene vida interior.", "COG-1": "Cómo organiza el modelo sus ideas, desde encabezados y listas hasta párrafos de texto corrido."}};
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
    care: ["Calidez y cuidado", D.care], behavior: ["Todo el comportamiento", D.parts[0][1]], wording: ["Redacción", D.parts[1][1]],
    layout: ["Formato", D.parts[2][1]], everything: ["Todo", [].concat.apply([], D.parts.map(function (p) { return p[1]; }))]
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
    return '<br>' + (n > 256 ? "Más de 256 GB de memoria" : (w === 'card' ? "{1} GB de memoria + tarjeta gráfica" : w === 'slow' ? "{1} GB de memoria, muy lento" : "{1} GB de memoria").replace('{1}', n));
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
    return '<span class="who"><b>' + name(m) + '</b><span class="by">' + maker(m) + ' · ' + (open(m) ? "Abierto" : "Cerrado") + needs(m) + (D.home.indexOf(m) > -1 ? '<br>' + "Probado en casa" : '') + (m.indexOf('gpt-4o') === 0 ? '<br>' + "Retirada prevista para el 14 de enero de 2027" : '') + '</span></span>';
  }

  function draw() {
    var set = which(), title = "Los más parecidos a {1}".replace('{1}', name(me));
    press($('sets'), set); press($('show'), show); press($('round'), round);
    document.querySelectorAll('#each input').forEach(function (x) { x.checked = on.has(x.value); });
    $('too-few').hidden = $('no-fit').hidden = true; $('memory').value = ram || ''; $('note-4o').hidden = me.indexOf('gpt-4o') !== 0;
    $('title').textContent = title;
    if (!on.size) { $('list').innerHTML = ''; $('more').hidden = true; $('top-three').textContent = "No has elegido ninguna cualidad."; $('none').hidden = false; }
    else {
      var rows = ranked().filter(function (r) { return (!show || open(r[0]) === (show === 'open')) && fits(r[0]); });
      $('none').hidden = true; $('too-few').hidden = rows.length > 0 || !!ram; $('no-fit').hidden = rows.length > 0 || !ram;
      $('list').innerHTML = rows.map(function (r, i) {
        return '<li data-m="' + r[0] + '" data-place="' + (i + 1) + '" data-like="' + r[1] + '"' + (i >= FIRST && !all ? ' hidden' : '') + '><span class="place" aria-hidden="true">' + (i + 1) + '</span>' + who(r[0]) +
          '<span class="bar" aria-hidden="true"><i class="' + (open(r[0]) ? 'open' : '') + '" style="width:' + r[1] + '%"></i></span><b class="like"><span class="hear">' + "Parecido" + ' </span>' + r[1] + '</b></li>';
      }).join('');
      $('more').hidden = rows.length <= FIRST; $('more').textContent = all ? "Mostrar los 10 primeros" : "Mostrar los {1}".replace('{1}', rows.length); $('more').setAttribute('aria-expanded', String(all));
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
        '<span class="dot" aria-hidden="true"><i style="left:' + (zero ? v : (v + 100) / 2) + '%"></i></span><b class="like"><span class="hear">' + "Puntuación" + ' </span>' + (v < 0 ? '\u2212' : '') + Math.abs(v) + '</b></li>';
    }).join('');
    $('more-one').textContent = allOne ? "Mostrar los 10 primeros" : "Mostrar los {1}".replace('{1}', rows.length); $('more-one').setAttribute('aria-expanded', String(allOne));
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
      return '<label><input type="checkbox" value="' + k + '"><span>' + (D.q[k] ? D.q[k][0] + (k === 'VAL-2' ? '' : '<span class="ends-of">' + "{1} o {2}".replace('{1}', D.q[k][1]).replace('{2}', D.q[k][2]) + '</span>') : D.w[k]) + '</span></label>';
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
