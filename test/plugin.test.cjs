'use strict'

const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const vm = require('node:vm')

const root = path.resolve(__dirname, '..')
const source = fs.readFileSync(path.join(root, 'client.js'), 'utf8')
let definition
const sandbox = {
  window: {
    __ModuleLoader__: {
      load(value) { definition = value },
    },
  },
}
vm.runInNewContext(source, sandbox, { filename: 'client.js' })
assert.ok(definition, 'the client module must register with the browser module loader')
assert.equal(definition.id, '@local/dsh-rtl-persian')
const plugin = definition.factory(() => { throw new Error('no runtime requires expected') })
const {
  detectDirection, looksLikeCommand, looksLikeCode, normalizeArabic, isPersianLocale, shouldAutoSelectPersian,
  transformDecl, FA_DICTIONARIES,
} = plugin.__internals

test('Persian and Arabic prose is right-to-left', () => {
  for (const value of [
    'سلام دنیا',
    'می‌خوام یک پلاگین درست کنی برای DeepSeek Harness',
    'RTL و LTR',
    'RTL و LTR در css',
    'متن RTL با کد npm install است',
    'سلام Python',
    'مرحبا بالعالم',
    'كيف حالك؟',
    'این یک آزمایش است.',
    'لطفاً این را بررسی کن',
  ]) assert.equal(detectDirection(value), true, value)
})

test('English-only and incidental Arabic words stay left-to-right', () => {
  for (const value of [
    '',
    'Hello world',
    'npm install',
    'Use RTL for فارسی text',
    'The Arabic word سلام means peace',
    'The Persian word و means and',
    '12345 - () []',
    'DeepSeek Harness',
  ]) assert.equal(detectDirection(value), false, value)
})

test('commands, paths, URLs and code fences are recognized as plain-text commands', () => {
  for (const value of [
    'npm install',
    'git status --short',
    'Get-ChildItem -Force',
    '/compact',
    'C:\\projects\\dsh_rtl',
    '.\\scripts\\build.ps1',
    '/usr/local/bin/node',
    '$ pnpm run dev',
    'PS> npm test',
    'https://example.com/docs',
    'echo سلام',
    '```\nconst name = "سلام"\n```',
  ]) assert.equal(looksLikeCommand(value), true, value)
})

test('natural-language Persian is not mistaken for a command', () => {
  for (const value of [
    'سلام دنیا',
    'RTL و LTR',
    'می‌خوام git status رو اجرا کنم',
    'لطفاً npm install را اجرا کن',
    '#سلام دنیا',
    'یک فایل C:\\projects\\dsh_rtl را باز کن',
  ]) assert.equal(looksLikeCommand(value), false, value)
})

test('plain-text code with Persian strings is recognized as code', () => {
  for (const value of [
    'const name = "سلام";\nconsole.log(name);',
    '{\n  "label": "سلام",\n  "value": 1\n}',
    'def greet():\n    return "سلام"',
    '<!-- سلام -->\n<div>سلام</div>',
  ]) assert.equal(looksLikeCode(value), true, value)
  assert.equal(looksLikeCode('#سلام دنیا'), false)
  assert.equal(looksLikeCode('سلام دنیا'), false)
})

test('Arabic normalization folds spelling variants for function-word evidence', () => {
  assert.equal(normalizeArabic('عَلَى'), 'علی')
  assert.equal(normalizeArabic('إلى'), 'الی')
  assert.equal(normalizeArabic('می‌شود'), 'میشود')
  assert.equal(normalizeArabic('كيف'), 'کیف')
})

test('manifest, locale metadata, and icon exports are present', () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'))
  assert.equal(manifest.name, definition.id)
  assert.equal(manifest.dsh.bundle.patch, './cordis.patch.yml')
  assert.equal(manifest.dsh.client.platform, 'web')
  assert.equal(manifest.exports['./client'], './client.js')
  assert.equal(manifest.exports['./icon'], './icon.svg')
  for (const [locale, title] of [['en', 'Persian UI & RTL layout'], ['fa', 'رابط فارسی و چیدمان راست‌چین']]) {
    const meta = JSON.parse(fs.readFileSync(path.join(root, 'locale', `${locale}.json`), 'utf8')).meta
    assert.equal(meta.title, title)
    assert.ok(meta.description.length > 30)
    assert.equal(meta.detail, undefined)
  }
  const icon = fs.readFileSync(path.join(root, 'icon.svg'), 'utf8')
  assert.match(icon, /^<svg width="36" height="36" viewBox="0 0 36 36"/)
  assert.doesNotMatch(icon, /<script|<style|<text|<image|foreignObject|onload=/i)
  assert.ok(fs.statSync(path.join(root, 'icon.svg')).size < 256 * 1024)
})

test('Persian application locale detection and direction constants are scoped', () => {
  assert.equal(isPersianLocale('fa'), true)
  assert.equal(isPersianLocale('fa-IR'), true)
  assert.equal(isPersianLocale('en'), false)
  assert.equal(isPersianLocale('faq'), false)
  assert.equal(isPersianLocale(undefined), false)
})

test('first-run Persian selection never overwrites a saved Host choice', () => {
  assert.equal(plugin.inject.includes('configForms'), true)
  assert.equal(shouldAutoSelectPersian({ status: 'ready', value: {}, user: undefined }), true)
  assert.equal(shouldAutoSelectPersian({ status: 'ready', value: undefined, user: {} }), true)
  assert.equal(shouldAutoSelectPersian({ status: 'ready', value: { preference: 'en' }, user: undefined }), false)
  assert.equal(shouldAutoSelectPersian({ status: 'ready', value: {}, user: { preference: 'en' } }), false)
  assert.equal(shouldAutoSelectPersian({ status: 'ready', value: { preference: 'fa' }, user: { preference: 'fa' } }), false)
  assert.equal(shouldAutoSelectPersian({ status: 'loading' }), false)
  assert.equal(shouldAutoSelectPersian({ status: 'unavailable' }), false)
  assert.equal(shouldAutoSelectPersian(null), false)
})

test('the stylesheet mirror turns physical directions into logical properties', () => {
  const mirroredDecl = (...args) => JSON.parse(JSON.stringify(transformDecl(...args)))
  assert.deepEqual(mirroredDecl('margin-left', '8px'), [['margin-inline-start', '8px']])
  assert.deepEqual(mirroredDecl('padding-right', '14px'), [['padding-inline-end', '14px']])
  assert.deepEqual(mirroredDecl('text-align', 'left'), [['text-align', 'start']])
  assert.deepEqual(mirroredDecl('text-align', 'right'), [['text-align', 'end']])
  assert.deepEqual(mirroredDecl('left', '12px'), [['inset-inline-start', '12px']])
  const mirrored = transformDecl('transform', 'translateX(-100%)')
  assert.equal(mirrored[0][0], 'transform')
  assert.match(mirrored[0][1], /--dsh-rtl-dir/)
  // Windows caption controls stay at the physical top-left next to the native menu.
  assert.equal(transformDecl('left', '12px', true), null)
  assert.equal(transformDecl('right', '48px', true), null)
  assert.deepEqual(mirroredDecl('padding-left', '8px', true), [['padding-inline-start', '8px']])
})

test('the built-in Persian language pack is complete and packaged', () => {
  const files = fs.readdirSync(path.join(root, 'i18n', 'fa')).filter(name => name.endsWith('.json'))
  assert.equal(files.length, 91)
  assert.equal(Object.keys(FA_DICTIONARIES).length, 91)
  let keyCount = 0
  for (const file of files) {
    const dict = JSON.parse(fs.readFileSync(path.join(root, 'i18n', 'fa', file), 'utf8'))
    assert.equal(JSON.stringify(dict), JSON.stringify(FA_DICTIONARIES[file.slice(0, -5)]), file)
    for (const [key, value] of Object.entries(dict)) {
      assert.equal(typeof value, 'string', `${file}:${key}`)
      keyCount += 1
    }
  }
  assert.equal(keyCount, 5659)
  assert.equal(FA_DICTIONARIES['permission.access'].mode, 'حالت دسترسی، فعلی: {name}')
  assert.equal(FA_DICTIONARIES.contextMenu.back, 'بازگشت')
  assert.equal(FA_DICTIONARIES.sidebar['panels.unpinTooltip'], 'برداشتن سنجاق از نوار کناری')
  assert.equal(FA_DICTIONARIES.entryCustomization['createPrompt.sidebar'].includes('سمت چپ'), false)
  for (const key of ['chrome.collapseAria', 'chrome.expandAria', 'command.collapsed', 'command.noFocus', 'command.toggle']) {
    assert.equal(FA_DICTIONARIES.sidebarRight[key].includes('راست'), false, key)
  }
  assert.ok(FA_DICTIONARIES.sidebarRight['command.toggle'].includes('پنل کناری'))
  // Built-in slash command input accepts English (and Chinese) tokens only.
  for (const command of ['goal', 'plan', 'feedback', 'compact', 'permission', 'export']) {
    assert.equal(FA_DICTIONARIES.command[`token.${command}`], command)
  }
  const guides = Object.keys(FA_DICTIONARIES['settings.agentPreset']).filter(key => key.startsWith('guide'))
  assert.ok(guides.length >= 14)
  assert.match(FA_DICTIONARIES['settings.agentPreset'].guideStandardExplanation, /^### نحوه کار/)
  assert.doesNotMatch(source, /61901|__DIAG_START__|__FA_DICTIONARIES__\*\/null/)
  const manifest = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'))
  assert.equal(manifest.version, '2.0.0')
  assert.equal(manifest.scripts.build, 'node scripts/build.mjs')
  assert.ok(manifest.files.includes('i18n/fa/*.json'))
  assert.ok(manifest.files.includes('THIRD_PARTY_NOTICES.md'))
  assert.ok(fs.existsSync(path.join(root, 'licenses', 'dsh-locale-pack.LICENSE.txt')))
  assert.ok(fs.existsSync(path.join(root, 'licenses', 'dsh-persian-rtl-w158.LICENSE.txt')))
})
