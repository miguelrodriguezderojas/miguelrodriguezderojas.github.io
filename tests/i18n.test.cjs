const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.join(__dirname, '..');
const translations = fs.readFileSync(path.join(root, 'i18n.js'), 'utf8');
const app = fs.readFileSync(path.join(root, 'app.js'), 'utf8');
const data = app.slice(0, app.indexOf('\nconst main ='));

function context(storage = {getItem: () => null}) {
  const ctx = vm.createContext({localStorage: storage});
  vm.runInContext(translations + '\n' + data, ctx);
  return ctx;
}

test('English is the default, with safe fallback for missing or blocked storage', () => {
  for (const storage of [
    {getItem: () => null}, {getItem: () => 'fr'},
    {getItem: () => {throw Error('Storage blocked');}}
  ]) assert.equal(vm.runInContext('language', context(storage)), 'en');
  assert.equal(vm.runInContext('language', context({getItem: () => 'es'})), 'es');
});

test('Both languages cover every interface message and interpolate project names', () => {
  const ctx = context();
  const result = vm.runInContext(`({
    en: Object.keys(messages.en).sort().join(','),
    es: Object.keys(messages.es).sort().join(','),
    label: t('projectDetails', {title: 'Tower Foundry'})
  })`, ctx);
  assert.equal(result.en, result.es);
  assert.equal(result.label, 'View details of Tower Foundry');
  for (const [, key] of app.matchAll(/\bt\('([a-zA-Z]+)'/g)) {
    assert.equal(vm.runInContext(`typeof messages.en[${JSON.stringify(key)}]`, ctx), 'string', key);
  }
});

test('All five projects translate their copy, technical sections and gallery without changing assets or links', () => {
  const ctx = context();
  const result = JSON.parse(vm.runInContext(`JSON.stringify({source: spanishProjects, english: projects})`, ctx));
  assert.equal(result.source.length, 5);
  result.source.forEach((source, index) => {
    const english = result.english[index];
    assert.equal(english.id, source.id);
    for (const key of ['cover', 'playUrl', 'showcaseUrl', 'trailerUrl']) assert.equal(english[key], source[key]);
    for (const key of ['description', 'premise', 'experience', 'coverAlt', 'availability', 'participation']) {
      if (source[key]) assert.notEqual(english[key], source[key], source.id + ': ' + key);
    }
    assert.equal(english.technicalDetails.length, source.technicalDetails.length);
    source.technicalDetails.forEach((section, i) => {
      assert.notEqual(english.technicalDetails[i].title, section.title);
      assert.equal(english.technicalDetails[i].paragraphs.length, section.paragraphs.length);
      section.paragraphs.forEach((paragraph, j) => assert.notEqual(english.technicalDetails[i].paragraphs[j], paragraph));
    });
    assert.equal(english.media.length, source.media.length);
    source.media.forEach((item, i) => {
      for (const key of ['src', 'poster', 'animated', 'width', 'height']) assert.equal(english.media[i][key], item[key]);
      for (const key of ['alt', 'caption']) assert.notEqual(english.media[i][key], item[key]);
    });
  });
  vm.runInContext("language = 'es'; projects = localizeProjects(spanishProjects)", ctx);
  assert.equal(vm.runInContext("projects.find(p => p.id === 'neon-maze').platform", ctx), 'Móvil');
  assert.equal(vm.runInContext('projects[0].premise === spanishProjects[0].premise', ctx), true);
});
