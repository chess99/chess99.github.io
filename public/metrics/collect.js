// 统计脚本只在没有表单、业务链接和交互内容的独立文档中运行。
(() => {
  if (location.origin !== 'https://cearl.cc' || parent === window) return
  const ga = 'G-C3YEYVPEBR'
  const baidu = '8864588cde35a2181784b07b34f770f9'

  function load(url) {
    const script = document.createElement('script')
    script.async = true
    script.src = url
    document.head.append(script)
  }

  window.startMetrics = ({ path, title, product, language, source }, countView) => {
    delete window.startMetrics
    document.title = title
    document.documentElement.lang = language
    const page = {
      page_location: location.origin + path,
      page_title: title,
      page_referrer: source,
      product,
      site_language: language,
    }

    window.dataLayer = []
    function gtag() { window.dataLayer.push(arguments) }
    gtag('consent', 'default', {
      analytics_storage: 'granted',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
    })
    gtag('js', new Date())
    gtag('config', ga, {
      ...page,
      send_page_view: false,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      cookie_domain: 'none',
      cookie_prefix: 'cearl',
    })
    if (countView) gtag('event', 'page_view', page)

    // 两家都只显式报一次业务页面，不能把统计容器本身计作浏览。
    const hm = window._hmt = []
    hm.push(['_setAutoPageview', false])
    hm.push(['_setReferrerOverride', source])
    if (countView) hm.push(['_trackPageview', path])
    load('https://www.googletagmanager.com/gtag/js?id=' + ga)
    load('https://hm.baidu.com/hm.js?' + baidu)

    return name => {
      gtag('event', name, page)
      window._hmt.push(['_trackEvent', product, name, language])
    }
  }
})()
