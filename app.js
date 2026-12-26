(function () {
  'use strict';
  var R = window.Readme, $ = function (id) { return document.getElementById(id); }, F = ['name', 'username', 'intro', 'working', 'learning', 'ask', 'location', 'fun', 'repos', 'website', 'linkedin', 'x', 'email'], KEY = 'profile-readme';
  R.SKILLS.forEach(function (s) { var l = document.createElement('label'), c = document.createElement('input'); c.type = 'checkbox'; c.value = s.name; c.name = 'skill'; l.appendChild(c); l.appendChild(document.createTextNode(' ' + s.name)); $('skills').appendChild(l); });
  try { var s = JSON.parse(localStorage.getItem(KEY)); if (s) { F.forEach(function (k) { if (s[k] != null) $(k).value = s[k]; }); ['wave', 'stats'].forEach(function (k) { if (s[k] != null) $(k).checked = s[k]; }); (s.skills || []).forEach(function (n) { var c = document.querySelector('[name=skill][value="' + n.replace(/"/g, '') + '"]'); if (c) c.checked = true; }); } } catch (e) {}
  function data() { var o = {}; F.forEach(function (k) { o[k] = $(k).value; }); o.wave = $('wave').checked; o.stats = $('stats').checked; o.skills = Array.prototype.filter.call(document.querySelectorAll('[name=skill]'), function (c) { return c.checked; }).map(function (c) { return c.value; }); return o; }
  function update() {
    var o = data(), md = R.build(o); $('out').value = md; $('preview').innerHTML = window.MD.render(md);
    var u = R.user(o.username) || 'your-username'; $('repoName').textContent = $('repoName2').textContent = u;
    $('msg').textContent = o.username && !R.user(o.username) ? 'That GitHub username does not look right: use letters, numbers and single hyphens.' : '';
    try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {}
  }
  $('form').addEventListener('input', update); $('form').addEventListener('change', update);
  $('copy').onclick = function () { (navigator.clipboard ? navigator.clipboard.writeText($('out').value) : Promise.reject()).then(function () { $('msg').textContent = 'Markdown copied.'; }, function () { $('out').select(); $('msg').textContent = 'Select all and copy the Markdown below.'; }); };
  $('dl').onclick = function () { var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([$('out').value], { type: 'text/markdown' })); a.download = 'README.md'; document.body.appendChild(a); a.click(); a.remove(); };
  update();
})();
