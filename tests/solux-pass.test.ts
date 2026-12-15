import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { existsSync, readFileSync } from 'node:fs'
import { test } from 'node:test'
import { products } from '../src/data/products'
import { loadPolicy } from '../src/data/policy-loader'
import { soluxMacScreenshots, soluxPass, soluxScreenshots } from '../src/data/solux-pass'
import { SUPPORTED_LOCALES } from '../src/router/routes'

test('Solux Pass and Opus Scanner keep separate App Store identities', () => {
  const solux = products.filter(product => product.appStoreUrl?.endsWith('id6846628987'))
  assert.deepEqual(solux, [soluxPass])
  assert.ok(products.find(product => product.slug === 'opus-scanner')?.appStoreUrl?.endsWith('id6452550631'))
  assert.equal(soluxPass.pricing.type, 'freemium')
  assert.equal(soluxPass.pricing.items?.[0].price, '$3.99')
  assert.ok(existsSync('public' + soluxPass.icon))
  assert.deepEqual(soluxPass.platforms, ['iOS', 'iPadOS'])
})

test('Solux Pass has distinct localized Mac demo images', () => {
  const digests = new Set<string>()
  for (const locale of SUPPORTED_LOCALES) {
    const shots = soluxMacScreenshots(locale)
    assert.equal(shots.length, 3)
    assert.equal(new Set(shots.map(shot => shot.alt)).size, shots.length)
    for (const shot of shots) {
      assert.equal(shot.type, 'mac')
      assert.ok(shot.url.startsWith('/images/screenshots/solux-pass/' + locale + '-mac-'))
      const file = readFileSync('public' + shot.url)
      assert.equal(file.toString('ascii', 8, 12), 'WEBP')
      assert.ok(file.length > 8000, shot.url)
      const digest = createHash('sha256').update(file).digest('hex')
      assert.ok(!digests.has(digest), shot.url)
      digests.add(digest)
    }
  }
})

for (const locale of SUPPORTED_LOCALES) {
  test('Solux Pass policy links and disclosures in ' + locale, async () => {
    const policy = await loadPolicy(soluxPass.slug)
    assert.ok(policy)
    const route = '/' + locale + '/app/' + soluxPass.slug
    for (const doc of [policy.privacy[locale], policy.terms[locale]]) {
      assert.match(doc, /^## .*Solux Pass/)
      assert.match(doc, /mailto:zhanggenlove@gmail\.com/)
      assert.match(doc, /iCloud/)
      assert.match(doc, /Pwned Passwords/)
      assert.match(doc, /Mac 1\.0\.0/)
      assert.match(doc, /iPadOS 1\.0\.1/)
      assert.match(doc, /TestFlight/)
      assert.match(doc, /Safari/)
    }
    assert.match(policy.privacy[locale], /CloudKit/)
    assert.match(policy.privacy[locale], /SHA-1/)
    assert.match(policy.privacy[locale], /HTTPS/)
    assert.match(policy.privacy[locale], /120\s*(seconds|秒)/)
    assert.match(policy.privacy[locale], /90\s*(seconds|秒)/)
    assert.match(policy.privacy[locale], /30\s*(seconds|秒)/)
    assert.match(policy.terms[locale], /3\.99/)
    assert.ok(policy.terms[locale].includes(route + '/privacy'))
    assert.ok(policy.terms[locale].includes(route + '#support'))
  })

  test('Solux Pass gallery uses local screenshots for ' + locale, () => {
    const gallery = soluxScreenshots(locale)
    assert.ok(gallery.length >= 8)
    assert.equal(new Set(gallery.map(shot => shot.alt)).size, gallery.length)
    assert.ok(gallery[0].url.endsWith('iphone-home.webp'))
    const files = gallery.map(shot => {
      assert.ok(shot.url.startsWith('/images/screenshots/solux-pass/' + locale + '-' + shot.type + '-'))
      const file = readFileSync('public' + shot.url)
      assert.equal(file.toString('ascii', 8, 12), 'WEBP')
      assert.ok(file.length > 8000, shot.url)
      return createHash('sha256').update(file).digest('hex')
    })
    assert.equal(new Set(files).size, files.length)
  })
}
