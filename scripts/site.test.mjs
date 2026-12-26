import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { test } from 'node:test'
import { runInNewContext } from 'node:vm'

const file = name => readFile(new URL('../dist/' + name, import.meta.url), 'utf8')

test('the root index lists child maps once and the primary map contains no child URLs', async () => {
  const links = text => [...text.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1])
  const index = await file('sitemap.xml')
  const main = await file('sitemap-main.xml')
  assert.match(index, /<sitemapindex /)
  assert.match(main, /<urlset /)
  const maps = links(index)
  const pages = links(main)
  assert.equal(new Set([...maps, ...pages]).size, maps.length + pages.length)
  assert.ok(maps.includes('https://cearl.cc/sitemap-main.xml'))
  assert.ok(maps.includes('https://cearl.cc/tab-out/sitemap.xml'))
  assert.ok(pages.includes('https://cearl.cc/signature-composer/'))
  assert.ok(pages.includes('https://cearl.cc/privacy/'))
  assert.ok(pages.includes('https://cearl.cc/'))
  for (const map of maps.slice(1)) {
    assert.ok(!pages.some(page => page.startsWith(new URL('.', map).href)))
  }
  const html = await file('index.html')
  assert.ok(html.includes('data-product-id="tab-out"'))
  assert.ok(html.includes('data-product-id="signature-composer"'))
  assert.doesNotMatch(html, /github\.com\/chess99\/tidy/)
  assert.match(await file('robots.txt'), /Sitemap: https:\/\/cearl\.cc\/sitemap\.xml/)
})

test('the isolated receiver starts one manual view per vendor and accepts only discrete event names', async () => {
  const scripts = []
  const env = {
    location: { origin: 'https://cearl.cc' },
    parent: {},
    document: { documentElement: {}, createElement: () => ({}), head: { append: s => scripts.push(s.src) } },
  }
  env.window = env
  runInNewContext(await file('metrics/collect.js'), env)
  assert.equal(scripts.length, 0)
  const report = env.startMetrics({ path: '/tab-out/', title: 'Tab Out', product: 'tab-out', language: 'en', source: '' }, true)
  assert.equal(scripts.length, 2)
  assert.equal(env.startMetrics, undefined)
  report('store_click')
  const google = env.dataLayer
  assert.equal(google.find(args => args[0] === 'config')[2].send_page_view, false)
  assert.deepEqual(google.filter(args => args[0] === 'event').map(args => args[1]).join(' '), 'page_view store_click')
  assert.equal(google.find(args => args[1] === 'page_view')[2].page_location, 'https://cearl.cc/tab-out/')
  assert.equal(env._hmt.find(args => args[0] === '_setAutoPageview')[1], false)
  assert.equal(env._hmt.filter(args => args[0] === '_trackPageview').length, 1)
  assert.equal(env._hmt.at(-1)[2], 'store_click')
})
