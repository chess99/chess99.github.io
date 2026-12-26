import type { ToolIconName } from '../components/icons'

interface ProjectDetails {
  id: string
  title: string
  description: string
  href: string
  ctaLabel: string
  sitemap?: string
}

export interface FeaturedProject extends ProjectDetails {
  tier: 'featured'
  subtitle?: string
  status?: string
  cover: { src: string; width: number; height: number }
}

export interface ToolProject extends ProjectDetails {
  tier: 'more'
  status: string
  icon: ToolIconName
}

export const projects: (FeaturedProject | ToolProject)[] = [
  {
    id: 'dayline',
    title: '日轨 Dayline',
    subtitle: '多轨时间轴 · 自动记录与回顾每一天',
    description:
      '无需手动打卡，将手机应用、Mac 工作时段、到访停留与行程轨迹、运动训练和相册照片对齐到同一时间刻度。数据纯本地存储，专注看清真实的时间去向。',
    href: 'https://dayline.cearl.cc/',
    cover: { src: '/covers/dayline.webp', width: 1280, height: 576 },
    tier: 'featured',
    status: '即将上架 · 独立付费应用',
    ctaLabel: '访问官网',
  },
  {
    id: 'ai-reading',
    title: '晨笙阅读',
    description:
      '用于选书、复盘与主题学习的书籍解读平台，提供单本深度解读、跨书主题阅读路径与全文搜索。',
    href: 'https://read.cearl.cc/',
    cover: { src: '/covers/ai-reading.webp', width: 1200, height: 750 },
    tier: 'featured',
    ctaLabel: '开始阅读',
  },
  {
    id: 'markgleam',
    title: 'MarkGleam',
    description:
      '浏览器本地运行的内容视觉工作台，支持 Markdown、代码、公式和图表，一键排版并导出图片与 PDF。',
    href: 'https://markgleam.com/',
    cover: { src: '/covers/markgleam.webp', width: 1200, height: 750 },
    tier: 'featured',
    ctaLabel: '打开工作台',
  },
  {
    id: 'tenonbox',
    title: 'TenonBox 榫盒',
    description:
      '面向独立开发者的开源 SaaS 模板，内置登录、支付、订阅、积分和管理后台。克隆源码就能在本机试用。',
    href: 'https://cearl.cc/TenonBox/',
    cover: { src: '/covers/tenonbox.webp', width: 1200, height: 750 },
    tier: 'featured',
    sitemap: 'sitemap.xml',
    ctaLabel: '预览模板',
  },
  {
    id: 'tab-out',
    title: 'Cearl Tab Out',
    description:
      '在新标签页连点同一个 × 逐页清理，或按网站和标签组批量关闭。保留固定页，误关可整批找回。',
    href: 'https://cearl.cc/tab-out/',
    sitemap: 'sitemap.xml',
    icon: 'tabs',
    tier: 'more',
    status: 'Chrome 扩展',
    ctaLabel: '在线体验',
  },
  {
    id: 'signature-composer',
    title: '逐字签名',
    description:
      '逐字手写并合成透明 PNG 电子签名，支持自然笔锋、墨色与字间距调节，笔迹仅在本地处理。',
    href: 'https://cearl.cc/signature-composer/',
    icon: 'pen',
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
    icon: 'chart',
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
    icon: 'terminal',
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
    icon: 'component',
    tier: 'more',
    status: 'VS Code 扩展',
    ctaLabel: '查看扩展',
  },
]
