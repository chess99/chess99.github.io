// 同一主机的静态站点共享一份配置和访客选择。未授权时不加载统计服务，不补报历史操作。
(() => {
  const origin = 'https://cearl.cc'
  if (location.origin !== origin || top !== window || window.cearlMetrics) return
  const path = new URL(document.querySelector('link[rel=canonical]')?.href || location.href).pathname
  if (location.pathname.replace(/index\.html$/, '') !== path) return
  const events = {
    home: ['dayline', 'ai-reading', 'markgleam', 'tenonbox', 'tab-out', 'signature-composer', 'trading-os',
      'mp-lens', 'mp-component-navigator', 'github', 'blog'].map(id => 'open_' + id.replaceAll('-', '_')),
    tenonbox: ['copy_command', 'source_click', 'release_click'],
    'tab-out': ['demo_start', 'demo_complete', 'demo_reopen', 'store_click', 'release_click'],
    'signature-composer': ['signature_start', 'signature_preview', 'signature_download', 'signature_copy'],
  }
  const product = path === '/privacy/' ? 'home' : path.split('/')[1].toLowerCase() || 'home'
  if (!Object.hasOwn(events, product)) return

  const key = 'cearl.analytics.v1'
  const en = document.documentElement.lang.startsWith('en')
  const text = (zh, english) => en ? english : zh
  const blocked = navigator.globalPrivacyControl || navigator.doNotTrack === '1'
  const choice = () => {
    try { return localStorage.getItem(key) } catch { return null }
  }
  let frame
  let send
  let counted = false
  const pending = []
  function start() {
    if (blocked || frame || path.endsWith('/privacy/')) return
    let source = ''
    try {
      const ref = new URL(document.referrer)
      if (['https:', 'http:'].includes(ref.protocol)) source = ref.origin + '/'
    } catch { /* 直接访问或来源被浏览器隐藏 */ }
    const embed = document.createElement('iframe')
    frame = embed
    // display:none 产生 0 高度视口，GA4 会把空文档误记为一次 90% 滚动。
    embed.tabIndex = -1
    embed.setAttribute('aria-hidden', 'true')
    embed.style.cssText = 'position:fixed;bottom:0;left:0;width:1px;height:1px;opacity:0;pointer-events:none;border:0'
    embed.title = 'Cearl Analytics'
    embed.referrerPolicy = 'no-referrer'
    embed.src = '/metrics/collect.html'
    embed.onload = () => {
      if (frame !== embed) return
      const connect = embed.contentWindow?.startMetrics
      if (!connect) return
      send = connect({ path, title: document.title, product, language: document.documentElement.lang, source }, !counted)
      counted = true
      for (const name of pending.splice(0)) track(name)
    }
    document.body.append(embed)
  }
  function stop() {
    frame?.remove()
    frame = send = undefined
    pending.length = 0
  }
  function track(name) {
    if (!frame || !events[product].includes(name)) return
    if (!send) {
      if (pending.length < 20) pending.push(name)
      return
    }
    try { send(name) } catch { /* 统计服务不可用时，产品功能照常工作 */ }
  }
  window.cearlMetrics = Object.freeze({ track })

  function follow(event) {
    if (!frame || (event.type === 'auxclick' && event.button !== 1)) return
    const link = event.target.closest('a[href]')
    if (!link) return
    if (product === 'home' && link.dataset.productId) {
      track('open_' + link.dataset.productId.replaceAll('-', '_'))
    } else if (product === 'tenonbox' && link.hostname === 'github.com') {
      if (link.pathname === '/chess99/TenonBox') track('source_click')
      if (link.pathname.startsWith('/chess99/TenonBox/releases/')) track('release_click')
    } else if (product === 'tab-out') {
      if (link.hostname === 'chromewebstore.google.com') track('store_click')
      if (link.hostname === 'github.com' && link.pathname.startsWith('/chess99/tab-out/releases/')) {
        track('release_click')
      }
    }
  }
  document.addEventListener('click', follow, true)
  document.addEventListener('auxclick', follow, true)

  // 选择框不覆盖功能控件。即使拒绝或禁用了存储，网站也可正常使用。
  if (blocked) return
  const css = document.createElement('link')
  css.rel = 'stylesheet'
  css.href = '/metrics/site.css'
  document.head.append(css)
  const button = (label, handler) => {
    const btn = document.createElement('button')
    btn.type = 'button'
    btn.textContent = label
    btn.onclick = handler
    return btn
  }
  const panel = document.createElement('aside')
  panel.className = 'cearl-consent'
  panel.setAttribute('aria-label', text('访问统计偏好', 'Analytics preferences'))
  const message = document.createElement('span')
  message.textContent = text(
    '允许 Google Analytics 和百度统计使用 Cookie 统计页面访问与功能使用次数吗？',
    'Allow Google Analytics and Baidu Analytics to use cookies for page views and feature usage?'
  )
  const policy = document.createElement('a')
  policy.href = !en ? '/privacy/' : product === 'tenonbox' ? '/privacy/#en' : '/tab-out/en/privacy/#analytics'
  policy.textContent = text('了解详情', 'Details')
  policy.target = '_blank'
  policy.rel = 'noopener noreferrer'
  message.append(' ', policy)
  const settings = button(text('访问统计', 'Analytics'), () => {
    document.body.append(panel)
    panel.hidden = false
    decline.focus()
  })
  settings.className = 'cearl-settings'
  const sync = value => {
    panel.hidden = value === 'allow' || value === 'deny'
    decline.setAttribute('aria-pressed', String(value === 'deny'))
    accept.setAttribute('aria-pressed', String(value === 'allow'))
    if (value === 'allow') start()
    else stop()
  }
  const decide = value => {
    try { localStorage.setItem(key, value) } catch { /* 仅当前页面生效 */ }
    sync(value)
  }
  const decline = button(text('不允许', 'Decline'), () => decide('deny'))
  const accept = button(text('允许', 'Allow'), () => decide('allow'))
  panel.append(message, decline, accept)
  const footer = document.querySelector('[data-analytics-footer]') || document.querySelector('footer')
  footer?.append(settings)
  document.body.prepend(panel)
  window.addEventListener('storage', e => {
    if (e.key === key || e.key === null) sync(choice())
  })
  window.addEventListener('pageshow', e => { if (e.persisted) sync(choice()) })
  sync(choice())
})()
