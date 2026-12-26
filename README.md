# Cearl 个人主页

[cearl.cc](https://cearl.cc/) 使用 React 和 Vite 预渲染静态首页，主分支由 GitHub Actions 发布到 GitHub Pages。产品官网由各自的仓库发布，主站维护入口、站点地图索引和访问统计。

## 本地开发

```sh
npm ci
npm run dev
npm run lint
npm run build
node --test scripts/site.test.mjs
```

作者与社交信息见 `src/data/profile.ts`，项目卡片见 `src/data/projects.ts`。

## 站点地图

构建时，`scripts/sitemaps.mjs` 根据 `src/data/projects.ts` 生成 `dist/sitemap.xml` 和 `dist/sitemap-main.xml`。在 `npm run build` 后检查这两份文件，无需在 `public/` 保留副本。

- `/sitemap.xml` 是根索引。`robots.txt` 与搜索后台只需登记这个地址。
- `/sitemap-main.xml` 列出主页、隐私说明和没有独立站点地图的同域产品页。
- 同域产品有多篇文章或多种语言时，先在产品仓库发布子地图，再在注册表为其设置 `sitemap: 'sitemap.xml'`。主站只登记子地图，页面清单留在产品仓库。
- 独立域名和子域名使用各自的站点地图。

## 访问统计

主站与同域产品共用 `/metrics/site.js`。该入口只在正式域名顶层且路径匹配规范网址时生效。未允许、拒绝统计、启用 DNT 或 GPC 时不加载第三方服务。隐私说明页保留偏好入口，不记录页面访问。关闭或阻止统计不影响产品功能。

允许后，`/metrics/collect.html` 在单独的文档加载 Google Analytics 4 和百度统计。两家均关闭自动页面浏览，由入口按实际页面路径记录一次，不附加查询参数或锚点。来源仅保留来源站点。页面语言和产品标识用于拆分报表。每次页面加载只计一次，重复加载脚本或切换偏好不会额外累计浏览。

| 事件 | 口径 |
| --- | --- |
| `open_tenonbox`、`open_tab_out`、`open_signature_composer` 等 | 首页卡片或导航跳转 |
| `demo_start`、`demo_complete`、`demo_reopen` | 演示开始、第一次清空一个模拟组、重新打开 |
| `store_click`、`release_click` | 前往应用商店、GitHub 发布页。实际安装量以商店报告为准 |
| `copy_command`、`source_click` | TenonBox 官网复制命令成功、前往源码仓库 |
| `signature_start`、`signature_preview` | 首次完成落笔、打开合并预览 |
| `signature_download`、`signature_copy` | 发起下载、成功写入剪贴板 |

GA4 的「网页和屏幕」按主机名 `cearl.cc` 过滤，再按网页路径查看。百度统计使用「受访页面」和「事件分析」。搜索曝光与搜索点击在 Search Console 网域资源按 URL 前缀查看。三者统计口径不同，浏览器拦截与用户选择也会影响结果。

新产品接入时，页面引用 `<script defer src="/metrics/site.js"></script>`，为产品登记固定的事件名，并提供页尾偏好入口及隐私说明。统计调用只传动作名，不传用户输入、图片、链接内容或任意附加参数。扩展包和本地工具不引入网站统计。
