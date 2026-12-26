const test = require('node:test');
const assert = require('node:assert/strict');
const MD = require('../md.js');
test('preview renderer handles escapes and stays safe', () => {
  assert.equal(MD.render('a \\*b\\* \\<x\\> **y**'), '<p>a *b* &lt;x&gt; <strong>y</strong></p>');
  assert.ok(!/<script/.test(MD.render('<script>alert(1)</script>')));
  assert.match(MD.render('![JS](https://img.shields.io/badge/JS-F7DF1E)'), /<img alt="JS" src="https:\/\/img.shields.io\/badge\/JS-F7DF1E">/);
});
