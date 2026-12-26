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
