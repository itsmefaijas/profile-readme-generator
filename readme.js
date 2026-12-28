/* GitHub profile README builder. Browser: window.Readme. Node: require('./readme.js'). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.Readme = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  // name, shields logo slug, colour
  var SKILLS = [['JavaScript', 'javascript', 'F7DF1E', '000'], ['TypeScript', 'typescript', '3178C6'], ['HTML5', 'html5', 'E34F26'], ['CSS', 'css', '663399'], ['Node.js', 'nodedotjs', '5FA04E'], ['React', 'react', '61DAFB', '000'], ['Vue.js', 'vuedotjs', '4FC08D'], ['Python', 'python', '3776AB'], ['Django', 'django', '092E20'], ['PHP', 'php', '777BB4'], ['Laravel', 'laravel', 'FF2D20'], ['Java', 'openjdk', '437291'], ['Kotlin', 'kotlin', '7F52FF'], ['Swift', 'swift', 'F05138'], ['Flutter', 'flutter', '02569B'], ['Dart', 'dart', '0175C2'], ['Go', 'go', '00ADD8'], ['Rust', 'rust', '000000'], ['C#', 'dotnet', '512BD4'], ['SQL', 'postgresql', '4169E1'], ['MySQL', 'mysql', '4479A1'], ['MongoDB', 'mongodb', '47A248'], ['Firebase', 'firebase', 'DD2C00'], ['Docker', 'docker', '2496ED'], ['Git', 'git', 'F05032'], ['GitHub Actions', 'githubactions', '2088FF'], ['Linux', 'linux', 'FCC624', '000'], ['Figma', 'figma', 'F24E1E'], ['Tailwind CSS', 'tailwindcss', '06B6D4'], ['WordPress', 'wordpress', '21759B'], ['C', 'c', 'A8B9CC', '000'], ['C++', 'cplusplus', '00599C'], ['Ruby', 'ruby', 'CC342D'], ['Ruby on Rails', 'rubyonrails', 'D30001'], ['Next.js', 'nextdotjs', '000000'], ['Angular', 'angular', '0F0F11'], ['Svelte', 'svelte', 'FF3E00'], ['Express', 'express', '000000'], ['Vite', 'vite', '646CFF'], ['Bootstrap', 'bootstrap', '7952B3'], ['Sass', 'sass', 'CC6699'], ['Redux', 'redux', '764ABC'], ['GraphQL', 'graphql', 'E10098'], ['Jest', 'jest', 'C21325'], ['npm', 'npm', 'CB3837'], ['Bash', 'gnubash', '4EAA25'], ['Google Cloud', 'googlecloud', '4285F4'], ['Vercel', 'vercel', '000000'], ['Netlify', 'netlify', '00C7B7'], ['Kubernetes', 'kubernetes', '326CE5'], ['Nginx', 'nginx', '009639'], ['Redis', 'redis', 'FF4438'], ['SQLite', 'sqlite', '003B57'], ['Supabase', 'supabase', '3FCF8E'], ['Android', 'android', '34A853'], ['Ubuntu', 'ubuntu', 'E95420'], ['TensorFlow', 'tensorflow', 'FF6F00'], ['Pandas', 'pandas', '150458'], ['Jupyter', 'jupyter', 'F37626'], ['Arduino', 'arduino', '00878F'], ['Raspberry Pi', 'raspberrypi', 'A22846'], ['Postman', 'postman', 'FF6C37'], ['Notion', 'notion', '000000'], ['Blender', 'blender', 'E87D0D'], ['Unity', 'unity', '000000']].map(function (s) { return { name: s[0], logo: s[1], color: s[2], text: s[3] || 'fff' }; });
  function mdText(s) { return String(s || '').replace(/[\\`*_{}\[\]<>#|]/g, '\\$&').replace(/\r?\n+/g, ' ').trim(); }
  function shieldLabel(s) { return encodeURIComponent(String(s).replace(/-/g, '--').replace(/_/g, '__')).replace(/%20/g, '_'); }
  var STYLES = ['for-the-badge', 'flat', 'flat-square', 'plastic'], THEMES = ['default', 'dark', 'radical', 'tokyonight', 'onedark', 'gruvbox', 'dracula', 'transparent'];
  function style(v) { return STYLES.indexOf(v) >= 0 ? v : 'for-the-badge'; }
  function badge(skillName, st) { var s = SKILLS.filter(function (x) { return x.name === skillName; })[0]; if (!s) return ''; return '![' + mdText(s.name) + '](https://img.shields.io/badge/' + shieldLabel(s.name) + '-' + s.color + '?style=' + style(st) + '&logo=' + s.logo + '&logoColor=' + s.text + ')'; }
  function user(u) { u = String(u || '').trim().replace(/^@/, ''); return /^[a-z\d](?:[a-z\d]|-(?=[a-z\d])){0,38}$/i.test(u) ? u : ''; }
  function repo(line, me) { var m = /^\s*(?:https:\/\/github\.com\/)?([\w.-]+)\/([\w.-]+?)(?:\.git)?\/?(?:(?:\s+[-—]\s+|\s*:\s*)(.*))?\s*$/.exec(line), r; if (m) r = { owner: m[1], name: m[2], note: m[3] || '' }; else { var n = /^\s*([\w.-]+?)(?:(?:\s+[-—]\s+|\s*:\s*)(.*))?\s*$/.exec(line); if (n && me) r = { owner: me, name: n[1], note: n[2] || '' }; } return r && user(r.owner) ? r : null; }
  function safeUrl(u) { u = String(u || '').trim(); return /^https:\/\/[^\s()<>"']+$/.test(u) ? u : ''; }
  // key, label, profile url prefix, colour, shields logo, prefix to strip
  var SOCIAL = [['linkedin', 'LinkedIn', 'https://www.linkedin.com/in/', '0A66C2', 'linkedin', /^https?:\/\/(www\.)?linkedin\.com\/in\//i], ['x', 'X', 'https://x.com/', '000000', 'x', /^https?:\/\/(www\.)?(x|twitter)\.com\//i], ['instagram', 'Instagram', 'https://www.instagram.com/', 'E4405F', 'instagram', /^https?:\/\/(www\.)?instagram\.com\//i], ['youtube', 'YouTube', 'https://www.youtube.com/@', 'FF0000', 'youtube', /^https?:\/\/(www\.)?youtube\.com\/@?/i], ['devto', 'Dev.to', 'https://dev.to/', '0A0A0A', 'devdotto', /^https?:\/\/dev\.to\//i], ['medium', 'Medium', 'https://medium.com/@', '000000', 'medium', /^https?:\/\/(www\.)?medium\.com\/@?/i], ['stackoverflow', 'Stack Overflow', 'https://stackoverflow.com/users/', 'F58025', 'stackoverflow', /^https?:\/\/stackoverflow\.com\/users\//i], ['leetcode', 'LeetCode', 'https://leetcode.com/u/', 'FFA116', 'leetcode', /^https?:\/\/leetcode\.com\/(u\/)?/i], ['kaggle', 'Kaggle', 'https://www.kaggle.com/', '20BEFF', 'kaggle', /^https?:\/\/(www\.)?kaggle\.com\//i], ['dribbble', 'Dribbble', 'https://dribbble.com/', 'EA4C89', 'dribbble', /^https?:\/\/(www\.)?dribbble\.com\//i]];
  function handle(v, re) { v = String(v || '').trim().replace(re, '').replace(/^@/, '').replace(/[/?#].*$/, ''); return /^[\w.-]{1,50}$/.test(v) ? v : ''; }
  function hex(v, d) { v = String(v || '').replace(/^#/, ''); return /^[0-9a-f]{6}$/i.test(v) ? v.toUpperCase() : d; }
  function themeQ(t) { return THEMES.indexOf(t) > 0 ? '&theme=' + t : ''; }
  function link(label, url, color, logo, o) { return o.linkStyle === 'badges' ? '[![' + label + '](https://img.shields.io/badge/' + shieldLabel(label) + '-' + color + '?style=' + style(o.badgeStyle) + (logo ? '&logo=' + logo + '&logoColor=white' : '') + ')](' + url + ')' : '[' + label + '](' + url + ')'; }
  function typing(lines, color) { var ls = String(lines || '').split('\n').map(function (l) { return l.trim(); }).filter(Boolean).slice(0, 4); if (!ls.length) return ''; return '![Typing text](https://readme-typing-svg.demolab.com?lines=' + ls.map(function (l) { return encodeURIComponent(l).replace(/%20/g, '+'); }).join(';') + '&center=true&vCenter=true&width=600&height=50&color=' + color + ')'; }
  /** o: {name, username, intro, working, learning, ask, fun, location, spoken, hire, pronouns, quote, typing, skills:[], repos:'lines', repoLayout, website, linkedin, x, instagram, …, email, stats, langs, streak, views, theme, wave, center, badgeStyle, linkStyle, accent, customTitle, customBody} */
  function build(o) {
    var me = user(o.username), L = [], links = [], head = [], acc = hex(o.accent, '2563EB'), st = style(o.badgeStyle);
    var nm = mdText(o.name); head.push('# ' + (o.wave ? (nm ? 'Hi, I\'m ' + nm : 'Hi there') + ' 👋' : nm || 'Hello'));
    var ty = typing(o.typing, acc); if (ty) head.push('', ty);
    if (o.intro) head.push('', mdText(o.intro));
    if (o.views && me) head.push('', '![Profile views](https://komarev.com/ghpvc/?username=' + me + '&label=Profile+views&color=' + acc.toLowerCase() + '&style=flat)');
    if (o.center) L.push('<div align="center">', ''); L.push.apply(L, head); if (o.center) L.push('', '</div>');
    var facts = [['🔭 I’m working on', o.working], ['🌱 I’m learning', o.learning], ['💬 Ask me about', o.ask], ['📍 Based in', o.location], ['🗣️ I speak', o.spoken], ['💼 Open to', o.hire], ['😄 Pronouns:', o.pronouns], ['⚡ Fun fact:', o.fun]].filter(function (f) { return f[1] && String(f[1]).trim(); });
    if (facts.length) { L.push(''); facts.forEach(function (f) { L.push('- ' + f[0] + ' ' + mdText(f[1])); }); }
    if (o.quote && String(o.quote).trim()) L.push('', '> ' + mdText(o.quote));
    var bs = (o.skills || []).map(function (n) { return badge(n, st); }).filter(Boolean); if (bs.length) L.push('', '## Tools I use', '', bs.join(' '));
    var rs = String(o.repos || '').split('\n').map(function (l) { return l.trim() ? repo(l, me) : null; }).filter(Boolean).slice(0, 8);
    if (rs.length) {
      L.push('', '## Featured projects', '');
      if (o.repoLayout === 'table') { L.push('| Project | About |', '| --- | --- |'); rs.forEach(function (r) { L.push('| [' + mdText(r.name) + '](https://github.com/' + r.owner + '/' + r.name + ') ![Stars](https://img.shields.io/github/stars/' + r.owner + '/' + r.name + '?style=flat&label=%E2%98%85) | ' + (mdText(r.note) || ' ') + ' |'); }); }
      else rs.forEach(function (r) { L.push('- [' + mdText(r.name) + '](https://github.com/' + r.owner + '/' + r.name + ')' + (r.note ? ': ' + mdText(r.note) : '')); });
    }
    if (o.customBody && String(o.customBody).trim()) L.push('', '## ' + (mdText(o.customTitle) || 'More about me'), '', String(o.customBody).replace(/\r\n?/g, '\n').trim());
    if (me && (o.stats || o.langs || o.streak)) {
      L.push('', '## GitHub stats', '');
      if (o.stats) L.push('![' + me + '\'s GitHub stats](https://github-readme-stats.vercel.app/api?username=' + me + '&show_icons=true&hide_border=true' + themeQ(o.theme) + ')');
      if (o.langs) L.push('![Top languages](https://github-readme-stats.vercel.app/api/top-langs/?username=' + me + '&layout=compact&hide_border=true' + themeQ(o.theme) + ')');
      if (o.streak) L.push('![GitHub streak](https://streak-stats.demolab.com?user=' + me + '&hide_border=true' + themeQ(o.theme) + ')');
    }
    if (me) links.push(link('GitHub', 'https://github.com/' + me, '181717', 'github', o));
    SOCIAL.forEach(function (s) { var h = handle(o[s[0]], s[5]); if (h) links.push(link(s[1], s[2] + h, s[3], s[4], o)); });
    if (safeUrl(o.website)) links.push(link('Website', safeUrl(o.website), acc, '', o)); if (/^[^\s@<>()]+@[^\s@<>()]+\.[a-z]{2,}$/i.test(o.email || '')) links.push(link('Email', 'mailto:' + o.email, 'EA4335', 'gmail', o));
    if (links.length) L.push('', '## Find me', '', links.join(o.linkStyle === 'badges' ? ' ' : ' · '));
    return L.join('\n') + '\n';
  }
  /** Pick featured repositories from the GitHub API list: own work, not forks or archived, most stars first. */
  function fromGithub(list, me) {
    me = String(me || '').toLowerCase();
    return (list || []).filter(function (r) { return r && !r.fork && !r.archived && String(r.name).toLowerCase() !== me && String(r.name).toLowerCase() !== me + '.github.io'; })
      .sort(function (a, b) { return (b.stargazers_count || 0) - (a.stargazers_count || 0) || String(b.pushed_at || '').localeCompare(String(a.pushed_at || '')); })
      .slice(0, 6).map(function (r) { var d = String(r.description || '').replace(/\s+/g, ' ').trim().slice(0, 100); return r.name + (d ? ' - ' + d : ''); }).join('\n');
  }
  var PRESETS = {
    developer: { intro: 'I build fast, simple web apps and tools.', working: 'an open source side project', learning: 'TypeScript and testing', ask: 'JavaScript, APIs and web performance', fun: 'I fix bugs better after tea', skills: ['JavaScript', 'TypeScript', 'Node.js', 'React', 'Git', 'Docker'], hire: 'freelance and full-time roles', typing: 'Full-stack developer\nI love clean code' },
    student: { intro: 'I am a computer science student who likes to build things.', working: 'my final year project', learning: 'data structures and Python', ask: 'study tips and beginner projects', fun: 'I learned to code from YouTube', skills: ['Python', 'Java', 'HTML5', 'CSS', 'Git', 'Linux'], hire: 'internships', typing: 'Student and builder\nLearning every day' },
    freelancer: { intro: 'I help small businesses get online with websites that work.', working: 'websites for local businesses', learning: 'SEO and accessibility', ask: 'websites, landing pages and WordPress', fun: 'I have built sites for a café, a gym and a garage', skills: ['HTML5', 'CSS', 'JavaScript', 'WordPress', 'Figma', 'Netlify'], hire: 'new website projects', typing: 'Websites for small businesses\nFast, clear and mobile first' },
    designer: { intro: 'I design clear, friendly interfaces.', working: 'a design system', learning: 'front-end code', ask: 'UI, UX and design systems', fun: 'I sketch every idea on paper first', skills: ['Figma', 'Blender', 'HTML5', 'CSS', 'Tailwind CSS', 'Notion'], hire: 'UI and UX projects', typing: 'UI and UX designer\nDesign that feels simple' },
    data: { intro: 'I turn data into answers people can use.', working: 'a dashboard project', learning: 'machine learning', ask: 'Python, SQL and data cleaning', fun: 'I check the data before I trust the chart', skills: ['Python', 'Pandas', 'Jupyter', 'SQL', 'TensorFlow', 'Git'], hire: 'data analyst roles', typing: 'Data analyst\nPython, SQL and charts' }
  };
  return { SKILLS: SKILLS, STYLES: STYLES, THEMES: THEMES, SOCIAL: SOCIAL, PRESETS: PRESETS, mdText: mdText, badge: badge, user: user, repo: repo, handle: handle, typing: typing, build: build, fromGithub: fromGithub };
});
