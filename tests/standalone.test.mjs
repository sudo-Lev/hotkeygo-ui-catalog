import { test } from 'node:test'
import { strict as assert } from 'node:assert'
import { readFile } from 'node:fs/promises'
import { faceEntries } from '../src/catalog-data.js'
import { icons } from '../src/icon-data.js'

const asset = name => new URL(`../public/assets/${name}`, import.meta.url)

test('the face catalog has unique names and visible expressions', () => {
  assert.ok(faceEntries.length > 0)
  assert.equal(new Set(faceEntries.map(([name]) => name)).size, faceEntries.length)
  for (const [name, expression] of faceEntries) {
    assert.ok(name && expression, 'Each face needs a name and expression')
  }
})

test('all catalog icons have unique names and local SVG files', async () => {
  const metadata = JSON.parse(await readFile(new URL('../src/icon-provenance.json', import.meta.url), 'utf8'))
  assert.ok(icons.length > 0)
  assert.equal(new Set(icons.map(([name]) => name)).size, icons.length)
  assert.deepEqual(icons, metadata.map(({ web, semantic }) => [web, semantic]))
  for (const [name] of icons) {
    const svg = await readFile(asset(`${name}.svg`), 'utf8')
    assert.match(svg, /<svg\b/)
  }
})

test('brand marks and fonts are bundled locally', async () => {
  for (const name of [
    'hotkeygo-logo-for-light-bg.svg', 'hotkeygo-logo-for-dark-bg.svg', 'favicon.svg',
    'Geist-Variable.ttf', 'GeistMono-Variable.ttf', 'JetBrainsMono-Medium.ttf', 'JetBrainsMono-ExtraBold.ttf'
  ]) {
    const file = await readFile(asset(name))
    assert.ok(file.length > 0, `${name} is empty`)
  }
})
