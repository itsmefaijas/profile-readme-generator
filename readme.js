/* GitHub profile README builder. Browser: window.Readme. Node: require('./readme.js'). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.Readme = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  // name, shields logo slug, colour
  var SKILLS = [['JavaScript', 'javascript', 'F7DF1E', '000'], ['TypeScript', 'typescript', '3178C6'], ['HTML5', 'html5', 'E34F26'], ['CSS', 'css', '663399'], ['Node.js', 'nodedotjs', '5FA04E'], ['React', 'react', '61DAFB', '000'], ['Vue.js', 'vuedotjs', '4FC08D'], ['Python', 'python', '3776AB'], ['Django', 'django', '092E20'], ['PHP', 'php', '777BB4'], ['Laravel', 'laravel', 'FF2D20'], ['Java', 'openjdk', '437291'], ['Kotlin', 'kotlin', '7F52FF'], ['Swift', 'swift', 'F05138'], ['Flutter', 'flutter', '02569B'], ['Dart', 'dart', '0175C2'], ['Go', 'go', '00ADD8'], ['Rust', 'rust', '000000'], ['C#', 'dotnet', '512BD4'], ['SQL', 'postgresql', '4169E1'], ['MySQL', 'mysql', '4479A1'], ['MongoDB', 'mongodb', '47A248'], ['Firebase', 'firebase', 'DD2C00'], ['Docker', 'docker', '2496ED'], ['Git', 'git', 'F05032'], ['GitHub Actions', 'githubactions', '2088FF'], ['Linux', 'linux', 'FCC624', '000'], ['Figma', 'figma', 'F24E1E'], ['Tailwind CSS', 'tailwindcss', '06B6D4'], ['WordPress', 'wordpress', '21759B']].map(function (s) { return { name: s[0], logo: s[1], color: s[2], text: s[3] || 'fff' }; });
  function mdText(s) { return String(s || '').replace(/[\\`*_{}\[\]<>#|]/g, '\\$&').replace(/\r?\n+/g, ' ').trim(); }
  function shieldLabel(s) { return encodeURIComponent(String(s).replace(/-/g, '--').replace(/_/g, '__')).replace(/%20/g, '_'); }
  function badge(skillName) { var s = SKILLS.filter(function (x) { return x.name === skillName; })[0]; if (!s) return ''; return '![' + mdText(s.name) + '](https://img.shields.io/badge/' + shieldLabel(s.name) + '-' + s.color + '?style=for-the-badge&logo=' + s.logo + '&logoColor=' + s.text + ')'; }
  function user(u) { u = String(u || '').trim().replace(/^@/, ''); return /^[a-z\d](?:[a-z\d]|-(?=[a-z\d])){0,38}$/i.test(u) ? u : ''; }
  function repo(line, me) { var m = /^\s*(?:https:\/\/github\.com\/)?([\w.-]+)\/([\w.-]+?)(?:\.git)?\/?(?:(?:\s+[-—]\s+|\s*:\s*)(.*))?\s*$/.exec(line), r; if (m) r = { owner: m[1], name: m[2], note: m[3] || '' }; else { var n = /^\s*([\w.-]+?)(?:(?:\s+[-—]\s+|\s*:\s*)(.*))?\s*$/.exec(line); if (n && me) r = { owner: me, name: n[1], note: n[2] || '' }; } return r && user(r.owner) ? r : null; }
  function safeUrl(u) { u = String(u || '').trim(); return /^https:\/\/[^\s()<>"']+$/.test(u) ? u : ''; }
  /** o: {name, username, intro, working, learning, ask, fun, location, skills:[], repos:'lines', website, linkedin, x, email, stats:bool, wave:bool} */
  function build(o) {
    var me = user(o.username), L = [], links = [];
    L.push('# ' + (o.wave ? 'Hi, I\'m ' : '') + (mdText(o.name) || 'Hello') + (o.wave ? ' 👋' : ''));
    if (o.intro) L.push('', mdText(o.intro));
    var facts = [['🔭 I’m working on', o.working], ['🌱 I’m learning', o.learning], ['💬 Ask me about', o.ask], ['📍 Based in', o.location], ['⚡ Fun fact:', o.fun]].filter(function (f) { return f[1] && String(f[1]).trim(); });
    if (facts.length) { L.push(''); facts.forEach(function (f) { L.push('- ' + f[0] + ' ' + mdText(f[1])); }); }
    var bs = (o.skills || []).map(badge).filter(Boolean); if (bs.length) L.push('', '## Tools I use', '', bs.join(' '));
    var rs = String(o.repos || '').split('\n').map(function (l) { return l.trim() ? repo(l, me) : null; }).filter(Boolean).slice(0, 8);
    if (rs.length) { L.push('', '## Featured projects', ''); rs.forEach(function (r) { L.push('- [' + mdText(r.name) + '](https://github.com/' + r.owner + '/' + r.name + ')' + (r.note ? ': ' + mdText(r.note) : '')); }); }
    if (o.stats && me) L.push('', '## GitHub stats', '', '![' + me + '\'s GitHub stats](https://github-readme-stats.vercel.app/api?username=' + me + '&show_icons=true&hide_border=true)');
    var lk = user(o.linkedin.replace(/^https:\/\/(www\.)?linkedin\.com\/in\//, '').replace(/\/$/, '')), xh = user(String(o.x || '').replace(/^https:\/\/(x|twitter)\.com\//, ''));
    if (me) links.push('[GitHub](https://github.com/' + me + ')'); if (lk) links.push('[LinkedIn](https://www.linkedin.com/in/' + lk + ')'); if (xh) links.push('[X](https://x.com/' + xh + ')');
    if (safeUrl(o.website)) links.push('[Website](' + safeUrl(o.website) + ')'); if (/^[^\s@<>()]+@[^\s@<>()]+\.[a-z]{2,}$/i.test(o.email || '')) links.push('[Email](mailto:' + o.email + ')');
    if (links.length) L.push('', '## Find me', '', links.join(' · '));
    return L.join('\n') + '\n';
  }
  return { SKILLS: SKILLS, mdText: mdText, badge: badge, user: user, repo: repo, build: build };
});
