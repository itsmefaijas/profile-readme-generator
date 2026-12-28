const test = require('node:test');
const assert = require('node:assert/strict');
const R = require('../readme.js');
const base = { name: 'Faijas', username: 'itsmefaijas', intro: 'I build small web tools.', working: 'a 100 project challenge', learning: '', ask: 'JavaScript', location: '', fun: '', skills: ['JavaScript', 'Node.js'], repos: 'pdf-toolkit - merge and split PDFs\nitsmefaijas/dhow-runner\nhttps://github.com/someone/thing', website: 'https://example.com', linkedin: '', x: '', email: '', stats: false, wave: true };
test('builds markdown', () => {
  const md = R.build(base);
  assert.match(md, /^# Hi, I'm Faijas 👋\n\nI build small web tools\.\n\n- 🔭 I’m working on a 100 project challenge\n- 💬 Ask me about JavaScript\n/);
  assert.match(md, /!\[JavaScript\]\(https:\/\/img\.shields\.io\/badge\/JavaScript-F7DF1E\?style=for-the-badge&logo=javascript&logoColor=000\)/);
  assert.match(md, /!\[Node\.js\]\(https:\/\/img\.shields\.io\/badge\/Node\.js-5FA04E/);
  assert.match(md, /- \[pdf-toolkit\]\(https:\/\/github.com\/itsmefaijas\/pdf-toolkit\): merge and split PDFs\n- \[dhow-runner\]\(https:\/\/github.com\/itsmefaijas\/dhow-runner\)\n- \[thing\]\(https:\/\/github.com\/someone\/thing\)/);
  assert.match(md, /\[GitHub\]\(https:\/\/github.com\/itsmefaijas\) · \[Website\]\(https:\/\/example.com\)\n$/);
});
test('escapes and validates', () => {
  assert.equal(R.mdText('a *b* [c](d) <x>'), 'a \\*b\\* \\[c\\](d) \\<x\\>');
  assert.equal(R.user('@good-name'), 'good-name'); assert.equal(R.user('bad--name'), ''); assert.equal(R.user('-x'), '');
  const md = R.build(Object.assign({}, base, { website: 'javascript:alert(1)', email: 'a@b.co', stats: true, linkedin: 'https://www.linkedin.com/in/faijas/' }));
  assert.ok(!/javascript:/.test(md)); assert.match(md, /\[Email\]\(mailto:a@b.co\)/); assert.match(md, /github-readme-stats/); assert.match(md, /linkedin.com\/in\/faijas\)/);
  assert.equal(R.badge('Nope'), ''); assert.match(R.badge('C#'), /badge\/C%23-512BD4/);
});
test('new options: centre, typing, views, stats cards, socials as badges, table and custom section', () => {
  const md = R.build(Object.assign({}, base, { center: true, typing: 'Full-stack developer\nI love; tea', views: true, stats: true, langs: true, streak: true, theme: 'dark', badgeStyle: 'flat', linkStyle: 'badges', repoLayout: 'table', instagram: '@faijas.dev', youtube: 'https://www.youtube.com/@mychannel', stackoverflow: 'https://stackoverflow.com/users/123/faijas', x: 'my_name', spoken: 'English, Malayalam', hire: 'freelance work', quote: 'Small tools, big help', customTitle: 'Now', customBody: 'Building **100** projects.', accent: '#7c3aed' }));
  assert.match(md, /^<div align="center">\n\n# Hi, I'm Faijas 👋\n\n!\[Typing text\]\(https:\/\/readme-typing-svg\.demolab\.com\?lines=Full-stack\+developer;I\+love%3B\+tea&center=true&vCenter=true&width=600&height=50&color=7C3AED\)\n\nI build small web tools\.\n\n!\[Profile views\]\(https:\/\/komarev\.com\/ghpvc\/\?username=itsmefaijas&label=Profile\+views&color=7c3aed&style=flat\)\n\n<\/div>\n/);
  assert.match(md, /- 🗣️ I speak English, Malayalam\n- 💼 Open to freelance work\n\n> Small tools, big help\n/);
  assert.match(md, /badge\/JavaScript-F7DF1E\?style=flat&/);
  assert.match(md, /\| Project \| About \|\n\| --- \| --- \|\n\| \[pdf-toolkit\]\(https:\/\/github.com\/itsmefaijas\/pdf-toolkit\) !\[Stars\]\(https:\/\/img.shields.io\/github\/stars\/itsmefaijas\/pdf-toolkit\?style=flat&label=%E2%98%85\) \| merge and split PDFs \|/);
  assert.match(md, /## Now\n\nBuilding \*\*100\*\* projects\.\n/);
  assert.match(md, /api\?username=itsmefaijas&show_icons=true&hide_border=true&theme=dark\)\n!\[Top languages\].*&theme=dark\)\n!\[GitHub streak\]\(https:\/\/streak-stats\.demolab\.com\?user=itsmefaijas&hide_border=true&theme=dark\)/);
  assert.match(md, /\[!\[GitHub\]\(https:\/\/img.shields.io\/badge\/GitHub-181717\?style=flat&logo=github&logoColor=white\)\]\(https:\/\/github.com\/itsmefaijas\) \[!\[X\]/);
  assert.match(md, /\(https:\/\/x.com\/my_name\)/); assert.match(md, /\(https:\/\/www.instagram.com\/faijas.dev\)/); assert.match(md, /\(https:\/\/www.youtube.com\/@mychannel\)/); assert.match(md, /\(https:\/\/stackoverflow.com\/users\/123\)/);
  assert.equal(R.handle('bad handle!', /^/), '');
  assert.equal(R.typing('', '000000'), '');
  assert.match(R.build(Object.assign({}, base, { name: '' })), /^# Hi there 👋\n/);
  assert.ok(!/theme=/.test(R.build(Object.assign({}, base, { stats: true, theme: 'nope' }))));
});
test('picks featured repositories from the GitHub list', () => {
  const list = [{ name: 'itsmefaijas', stargazers_count: 9 }, { name: 'forked', fork: true, stargazers_count: 50 }, { name: 'old', archived: true }, { name: 'a', stargazers_count: 2, description: 'First\nline' }, { name: 'b', stargazers_count: 5 }, { name: 'c', stargazers_count: 2, pushed_at: '2026-12-01', description: '' }];
  assert.equal(R.fromGithub(list, 'ItsMeFaijas'), 'b\nc\na - First line');
  assert.ok(R.SKILLS.length >= 60); assert.ok(Object.keys(R.PRESETS).length >= 4);
  Object.keys(R.PRESETS).forEach(k => R.PRESETS[k].skills.forEach(n => assert.ok(R.badge(n), k + ' ' + n)));
});
