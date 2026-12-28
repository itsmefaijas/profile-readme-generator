(function () {
  'use strict';
  var R = window.Readme, $ = function (id) { return document.getElementById(id); }, KEY = 'profile-readme',
    F = ['name', 'username', 'intro', 'typing', 'working', 'learning', 'ask', 'location', 'spoken', 'hire', 'pronouns', 'fun', 'quote', 'repos', 'repoLayout', 'website', 'email', 'customTitle', 'customBody', 'badgeStyle', 'linkStyle', 'theme', 'accent'].concat(R.SOCIAL.map(function (s) { return s[0]; })),
    C = ['wave', 'center', 'views', 'stats', 'langs', 'streak', 'dark'];
  R.THEMES.forEach(function (t) { var o = document.createElement('option'); o.value = t; o.textContent = t[0].toUpperCase() + t.slice(1); $('theme').appendChild(o); });
  R.SKILLS.forEach(function (s) { var l = document.createElement('label'), c = document.createElement('input'); c.type = 'checkbox'; c.value = s.name; c.name = 'skill'; l.appendChild(c); l.appendChild(document.createTextNode(' ' + s.name)); $('skills').appendChild(l); });
  function apply(s) { if (!s) return; F.forEach(function (k) { if (s[k] != null && $(k)) $(k).value = s[k]; }); C.forEach(function (k) { if (s[k] != null) $(k).checked = !!s[k]; }); if (s.skills) Array.prototype.forEach.call(document.querySelectorAll('[name=skill]'), function (c) { c.checked = s.skills.indexOf(c.value) >= 0; }); }
  try { apply(JSON.parse(localStorage.getItem(KEY))); } catch (e) {}
  function data() { var o = {}; F.forEach(function (k) { o[k] = $(k).value; }); C.forEach(function (k) { o[k] = $(k).checked; }); o.skills = Array.prototype.filter.call(document.querySelectorAll('[name=skill]'), function (c) { return c.checked; }).map(function (c) { return c.value; }); return o; }
  function preview(md) { var html = '', re = /^<div align="center">\n([\s\S]*?)^<\/div>$/m, m; while ((m = re.exec(md))) { html += window.MD.render(md.slice(0, m.index)) + '<div class="ctr">' + window.MD.render(m[1]) + '</div>'; md = md.slice(m.index + m[0].length); } return html + window.MD.render(md); }
  function say(t) { $('msg').textContent = t; }
  function update() {
    var o = data(), md = R.build(o); $('out').value = md; $('preview').innerHTML = preview(md); $('preview').classList.toggle('dark', o.dark);
    var u = R.user(o.username) || 'your-username'; $('repoName').textContent = $('repoName2').textContent = u;
    $('skillN').textContent = o.skills.length ? '(' + o.skills.length + ' chosen)' : ''; $('size').textContent = md.split('\n').length + ' lines';
    say(o.username && !R.user(o.username) ? 'That GitHub username does not look right: use letters, numbers and single hyphens.' : (o.stats || o.langs || o.streak || o.views) && !R.user(o.username) ? 'Add your GitHub username to show the cards and the views counter.' : '');
    try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {}
  }
  $('form').addEventListener('input', update); $('form').addEventListener('change', update); $('dark').onchange = update;
  $('skillQ').oninput = function () { var q = this.value.toLowerCase().trim(); Array.prototype.forEach.call($('skills').children, function (l) { l.hidden = q && l.textContent.toLowerCase().indexOf(q) < 0; }); };
  $('preset').onchange = function () { var p = R.PRESETS[this.value]; if (!p) return; var s = {}; Object.keys(p).forEach(function (k) { s[k] = p[k]; }); apply(s); this.value = ''; update(); say('Sample filled in. Change any line to make it yours.'); };
  $('gh').onclick = function () {
    var u = R.user($('username').value); if (!u) { say('Type your GitHub username first.'); $('username').focus(); return; }
    var b = this; b.disabled = true; say('Reading your public GitHub profile…');
    var get = function (url) { return fetch(url, { headers: { Accept: 'application/vnd.github+json' } }).then(function (r) { if (!r.ok) throw new Error(r.status === 404 ? 'No GitHub user called ' + u + '.' : r.status === 403 ? 'GitHub is limiting requests right now. Try again in a few minutes.' : 'GitHub answered ' + r.status + '.'); return r.json(); }); };
    Promise.all([get('https://api.github.com/users/' + u), get('https://api.github.com/users/' + u + '/repos?per_page=100&sort=pushed')]).then(function (res) {
      var p = res[0], filled = [];
      [['name', p.name], ['intro', p.bio], ['location', p.location], ['website', /^https:\/\//.test(p.blog || '') ? p.blog : ''], ['x', p.twitter_username]].forEach(function (f) { if (f[1] && !$(f[0]).value.trim()) { $(f[0]).value = f[1]; filled.push(f[0]); } });
      var rs = R.fromGithub(res[1], u); if (rs && !$('repos').value.trim()) { $('repos').value = rs; filled.push('projects'); }
      update(); say(filled.length ? 'Filled in from GitHub: ' + filled.join(', ') + '. Empty fields only, so nothing you typed was changed.' : 'Your fields are already filled, so nothing was changed.');
    }).catch(function (e) { say(e.message || 'Could not reach GitHub.'); }).then(function () { b.disabled = false; });
  };
  $('exp').onclick = function () { var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(data(), null, 2)], { type: 'application/json' })); a.download = 'profile-readme-answers.json'; document.body.appendChild(a); a.click(); a.remove(); };
  $('imp').onchange = function () { var f = this.files[0]; if (!f) return; f.text().then(function (t) { apply(JSON.parse(t)); update(); say('Answers loaded.'); }).catch(function () { say('That file is not a saved answers file.'); }); this.value = ''; };
  $('reset').onclick = function () { if (!confirm('Clear all your answers?')) return; try { localStorage.removeItem(KEY); } catch (e) {} location.reload(); };
  $('copy').onclick = function () { (navigator.clipboard ? navigator.clipboard.writeText($('out').value) : Promise.reject()).then(function () { say('Markdown copied.'); }, function () { $('out').select(); say('Select all and copy the Markdown below.'); }); };
  $('dl').onclick = function () { var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([$('out').value], { type: 'text/markdown' })); a.download = 'README.md'; document.body.appendChild(a); a.click(); a.remove(); };
  update();
})();
