import { test } from 'node:test'
import { strict as assert } from 'node:assert'
import { access, readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { faceEntries } from '../src/catalog-data.js'

const nativeRoot = process.env.HOTKEYGO_ROOT || resolve(process.cwd(), '../hotkeygo')

try {
  await access(resolve(nativeRoot, 'HotkeyGo/Core/DesignSystem/HotkeyGoFace.swift'))
} catch {
  throw new Error(`Native checkout not found at ${nativeRoot}. Set HOTKEYGO_ROOT to the native hotkeygo project.`)
}

test('all catalog faces match the native open expressions', async () => {
  const swift = await readFile(resolve(nativeRoot, 'HotkeyGo/Core/DesignSystem/HotkeyGoFace.swift'), 'utf8')
  const open = swift.split('var open: String {')[1]?.split('var shut: String {')[0]
  assert.ok(open, 'The native face definition could not be found')
  const nativeFaces = Array.from(open.matchAll(/case \.(\w+): "([^"]+)"/g), match => [match[1], match[2]])
  assert.ok(nativeFaces.length > 0, 'No native face expressions found')
  assert.deepEqual(faceEntries, nativeFaces)
})

test('catalog Phosphor icons match their native template assets', async () => {
  const iconMetadata = JSON.parse(await readFile(new URL('../src/icon-provenance.json', import.meta.url), 'utf8'))
  const swift = await readFile(resolve(nativeRoot, 'HotkeyGo/Core/DesignSystem/HotkeyGoUI.swift'), 'utf8')
  for (const { semantic, asset, web } of iconMetadata) {
    assert.ok(swift.includes(`case .${semantic}: .asset("${asset}")`), `Native mapping missing for ${semantic}`)
    const imageSet = resolve(nativeRoot, 'HotkeyGo/Assets.xcassets', `${asset}.imageset`)
    const contents = JSON.parse(await readFile(resolve(imageSet, 'Contents.json'), 'utf8'))
    const [nativeIcon, webIcon] = await Promise.all([
      readFile(resolve(imageSet, contents.images[0].filename), 'utf8'),
      readFile(new URL(`../public/assets/${web}.svg`, import.meta.url), 'utf8')
    ])
    assert.equal(webIcon, nativeIcon, `${semantic} differs between catalog and native`)
  }
})

test('catalog wordmarks match the brand kit', async () => {
  for (const appearance of ['light', 'dark']) {
    const name = `hotkeygo-logo-for-${appearance}-bg.svg`
    const [brand, web] = await Promise.all([
      readFile(resolve(nativeRoot, 'brand-assets/01-logo/svg', name), 'utf8'),
      readFile(new URL(`../public/assets/${name}`, import.meta.url), 'utf8')
    ])
    assert.equal(web, brand, `${appearance} wordmark differs from the brand kit`)
  }
})
