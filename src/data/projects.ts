export interface Project {
  id: string
  title: string
  subtitle?: string
  description: string
  href: string
  tags: string[]
  cover?: string
  tier: 'featured' | 'more'
  status: string
  ctaLabel: string
  featuredBadge?: string
}

export const projects: Project[] = [
  {
    id: 'dayline',
    title: '日轨 Dayline',
    subtitle: '多轨时间轴 · 自动记录与回顾每一天',
    description:
      '无需手动打卡，将手机应用、Mac 工作时段、到访停留与行程轨迹、运动训练和相册照片对齐到同一时间刻度。数据纯本地存储，专注看清真实的时间去向。',
    href: 'https://dayline.cearl.cc/',
    tags: ['ANDROID', 'MAC', 'PRODUCT'],
    cover: '/covers/dayline.png',
    tier: 'featured',
    status: '即将上架 · 独立付费应用',
    ctaLabel: '访问官网',
    featuredBadge: '正在打磨',
  },
  {
    id: 'ai-reading',
    title: '晨笙阅读',
    description:
      '用于选书、复盘与主题学习的书籍解读平台，提供单本深度解读、跨书主题阅读路径与全文搜索。',
    href: 'https://read.cearl.cc/',
    tags: ['AI', 'READING'],
    cover: '/covers/ai-reading.png',
    tier: 'featured',
    status: '在线使用',
    ctaLabel: '开始阅读',
  },
  {
    id: 'markgleam',
    title: 'MarkGleam',
    description:
      '浏览器本地运行的内容视觉工作台，支持 Markdown、代码、公式和图表，一键排版并导出图片与 PDF。',
    href: 'https://markgleam.com/',
    tags: ['TOOL', 'MARKDOWN'],
    cover: '/covers/markgleam.jpg',
    tier: 'featured',
    status: '在线使用',
    ctaLabel: '打开工作台',
  },
  {
    id: 'signature-composer',
    title: '逐字签名',
    description:
      '逐字手写并合成透明 PNG 电子签名，支持自然笔锋、墨色与字间距调节，零上传纯本地处理。',
    href: 'https://cearl.cc/signature-composer/',
    tags: ['TOOL', 'WEB'],
    cover: '/covers/signature-composer.svg',
    tier: 'more',
    status: '在线工具',
    ctaLabel: '打开工具',
  },
  {
    id: 'trading-os',
    title: 'Trading OS',
    description:
      '覆盖 A 股、港股与美股的投资研究工作台，汇集公司、行业和宏观研究工作流。',
    href: 'https://github.com/chess99/trading-os',
    tags: ['TRADING', 'AI'],
    cover: '/covers/trading-os.png',
    tier: 'more',
    status: '开源',
    ctaLabel: '查看仓库',
  },
  {
    id: 'tidy',
    title: 'Tidy',
    description:
      '本地照片 / 视频整理与去重工具，以内容哈希为主键，支持可恢复一致性落盘。',
    href: 'https://github.com/chess99/tidy',
    tags: ['TOOL', 'CLI'],
    cover: '/covers/tidy.jpg',
    tier: 'more',
    status: '开源',
    ctaLabel: '查看仓库',
  },
  {
    id: 'mp-lens',
    title: 'MP Lens',
    description:
      '微信小程序依赖分析与代码清理 CLI，一键发现并安全移除项目中未使用的文件与依赖。',
    href: 'https://github.com/chess99/mp-lens',
    tags: ['TOOL', 'WECHAT'],
    cover: '/covers/mp-lens.jpg',
    tier: 'more',
    status: '开源',
    ctaLabel: '查看仓库',
  },
  {
    id: 'mp-component-navigator',
    title: 'MP Component Navigator',
    description:
      'VS Code 扩展，在微信小程序项目中快速跳转到组件定义，零配置开箱即用。',
    href: 'https://marketplace.visualstudio.com/items?itemName=mp-kit.mp-component-jumper',
    tags: ['VSCODE', 'WECHAT'],
    cover: '/covers/mp-component-navigator.png',
    tier: 'more',
    status: 'VS Code 扩展',
    ctaLabel: '查看扩展',
  },
]
