import { writeFile } from 'node:fs/promises'
import { join } from 'node:path'

const origin = 'https://cearl.cc'
const indexPath = '/sitemap.xml'
const mainPath = '/sitemap-main.xml'

function xml(root, item, urls) {
  const body = urls.map(url => '  <' + item + '><loc>' + url + '</loc></' + item + '>').join('\n')
  return '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<' + root + ' xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    body + '\n</' + root + '>\n'
}

// 使用和项目卡片相同的注册表。独立子域自行提交，带子地图的产品只登记其子地图。
export async function writeSitemaps(dist, projects) {
  const pages = [origin + '/', origin + '/privacy/']
  const maps = [origin + mainPath]
  const seen = new Set([...pages, ...maps, origin + indexPath])
  for (const { href, sitemap } of projects) {
    const project = new URL(href)
    if (project.origin !== origin) continue
    if (project.search || project.hash || !project.pathname.endsWith('/') || seen.has(href)) {
      throw new Error('Invalid or duplicate project URL: ' + href)
    }
    seen.add(href)
    if (!sitemap) {
      pages.push(href)
      continue
    }
    const map = new URL(sitemap, href)
    if (!map.href.startsWith(href) || !map.pathname.endsWith('.xml') || map.search || map.hash || seen.has(map.href)) {
      throw new Error('Invalid or duplicate child sitemap: ' + map.href)
    }
    maps.push(map.href)
    seen.add(map.href)
  }
  await writeFile(join(dist, indexPath), xml('sitemapindex', 'sitemap', maps))
  await writeFile(join(dist, mainPath), xml('urlset', 'url', pages))
}
