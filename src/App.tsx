import React from 'react'
import { profile } from './data/profile'
import { projects, type Project } from './data/projects'
import {
  IconGitHub,
  IconJike,
  IconXiaohongshu,
  IconWechat,
} from './components/icons'

function SectionHeader({
  index,
  title,
  subtitle,
}: {
  index: string
  title: string
  subtitle: string
}) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-ink/[0.1] pb-4">
      <div className="flex items-center gap-3">
        <span className="font-serif text-[18px] italic text-vermilion">{index}</span>
        <span className="h-3.5 w-[1.5px] bg-ink/15" aria-hidden="true" />
        <h2 className="text-[18px] font-semibold tracking-tight text-ink sm:text-[20px]">
          {title}
        </h2>
      </div>
      <p className="text-[13px] text-muted">{subtitle}</p>
    </div>
  )
}

function FlagshipCard({ project }: { project: Project }) {
  return (
    <a
      href={project.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group grid grid-cols-1 overflow-hidden rounded-2xl border border-ink/[0.1] bg-paper-card shadow-sm transition-all duration-300 ease-ios hover:-translate-y-0.5 hover:border-ink/25 hover:shadow-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vermilion/50 focus-visible:ring-offset-2 focus-visible:ring-offset-paper lg:grid-cols-12"
    >
      <div className="flex flex-col justify-between gap-6 p-6 sm:p-8 lg:col-span-5">
        <div className="flex flex-col gap-3.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-vermilion/10 px-2.5 py-0.5 text-[11px] font-semibold text-vermilion">
              <span className="h-1.5 w-1.5 rounded-full bg-vermilion" aria-hidden="true" />
              {project.status}
            </span>
          </div>
          <div>
            <h3 className="text-[22px] font-bold tracking-tight text-ink sm:text-[25px]">
              {project.title}
            </h3>
            {project.subtitle && (
              <p className="mt-1 text-[13px] font-medium text-muted">
                {project.subtitle}
              </p>
            )}
          </div>
          <p className="text-[14px] leading-relaxed text-ink/75">
            {project.description}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-ink/[0.08] pt-4">
          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded border border-ink/[0.1] bg-paper/80 px-2 py-0.5 text-[10px] font-medium tracking-wider text-muted"
              >
                {tag}
              </span>
            ))}
          </div>
          <span className="inline-flex items-center gap-1 text-[13px] font-semibold text-vermilion transition-transform duration-200 group-hover:translate-x-0.5">
            {project.ctaLabel}
            <span aria-hidden="true">→</span>
          </span>
        </div>
      </div>

      <div className="relative overflow-hidden border-t border-ink/[0.08] bg-[#EDE8DC] lg:col-span-7 lg:border-l lg:border-t-0">
        {project.cover && (
          <img
            src={project.cover}
            alt={project.title}
            className="h-full w-full object-cover transition-transform duration-500 ease-ios group-hover:scale-[1.02]"
          />
        )}
      </div>
    </a>
  )
}

function FeaturedCard({ project }: { project: Project }) {
  return (
    <a
      href={project.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col overflow-hidden rounded-2xl border border-ink/[0.1] bg-paper-card shadow-sm transition-all duration-300 ease-ios hover:-translate-y-0.5 hover:border-ink/25 hover:shadow-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vermilion/50 focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
    >
      <div className="aspect-[16/10] w-full overflow-hidden border-b border-ink/[0.08] bg-[#EDE8DC]">
        {project.cover && (
          <img
            src={project.cover}
            alt={project.title}
            className="h-full w-full object-cover object-top transition-transform duration-500 ease-ios group-hover:scale-[1.02]"
          />
        )}
      </div>
      <div className="flex flex-1 flex-col justify-between gap-4 p-5 sm:p-6">
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-[17px] font-semibold tracking-tight text-ink">
              {project.title}
            </h3>
            <span className="rounded-full border border-ink/[0.1] bg-paper px-2.5 py-0.5 text-[11px] font-medium text-muted">
              {project.status}
            </span>
          </div>
          <p className="text-[13px] leading-relaxed text-ink/70">
            {project.description}
          </p>
        </div>

        <div className="flex items-center justify-between gap-2 pt-1">
          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded border border-ink/[0.1] bg-paper/80 px-1.5 py-0.5 text-[10px] font-medium tracking-wider text-muted"
              >
                {tag}
              </span>
            ))}
          </div>
          <span className="inline-flex items-center gap-1 text-[12px] font-semibold text-ink/75 transition-colors group-hover:text-vermilion">
            {project.ctaLabel}
            <span aria-hidden="true">→</span>
          </span>
        </div>
      </div>
    </a>
  )
}

function ToolCard({ project }: { project: Project }) {
  return (
    <a
      href={project.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col overflow-hidden rounded-xl border border-ink/[0.1] bg-paper-card transition-all duration-200 ease-ios hover:-translate-y-0.5 hover:border-ink/25 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vermilion/50 focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
    >
      <div className="aspect-[16/10] w-full overflow-hidden border-b border-ink/[0.08] bg-[#EDE8DC]">
        {project.cover && (
          <img
            src={project.cover}
            alt={project.title}
            className="h-full w-full object-cover transition-transform duration-300 ease-ios group-hover:scale-[1.03]"
          />
        )}
      </div>
      <div className="flex flex-1 flex-col justify-between gap-3 p-4">
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-[15px] font-semibold leading-snug text-ink">
              {project.title}
            </h3>
            <span className="shrink-0 text-[11px] font-medium text-muted">
              {project.status}
            </span>
          </div>
          <p className="text-[12.5px] leading-relaxed text-ink/65">
            {project.description}
          </p>
        </div>

        <div className="flex items-center justify-between gap-2 pt-1">
          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded border border-ink/[0.1] bg-paper/80 px-1.5 py-0.5 text-[10px] font-medium tracking-wider text-muted"
              >
                {tag}
              </span>
            ))}
          </div>
          <span className="text-[12px] font-medium text-muted transition-colors group-hover:text-vermilion">
            {project.ctaLabel} →
          </span>
        </div>
      </div>
    </a>
  )
}

function SocialLink({
  href,
  label,
  children,
}: {
  href: string
  label: string
  children: React.ReactNode
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      className="flex h-10 w-10 items-center justify-center rounded-xl border border-ink/[0.12] bg-paper-card text-ink/65 shadow-sm transition-all hover:border-ink/30 hover:text-ink active:scale-95"
    >
      {children}
    </a>
  )
}

function WechatButton({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false)

  React.useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="微信公众号（极客小屋）"
        title="微信公众号（极客小屋）"
        className="flex h-10 w-10 items-center justify-center rounded-xl border border-ink/[0.12] bg-paper-card text-ink/65 shadow-sm transition-all hover:border-ink/30 hover:text-ink active:scale-95"
      >
        {children}
      </button>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4"
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="极客小屋微信公众号二维码"
        >
          <div
            className="flex w-full max-w-[280px] flex-col items-center gap-3 rounded-2xl border border-ink/10 bg-paper-card p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={profile.social.wechatQr}
              alt="极客小屋微信公众号二维码"
              className="h-48 w-48 rounded-lg bg-white object-contain"
            />
            <p className="text-[14px] font-semibold text-ink">极客小屋</p>
            <p className="text-center text-[12px] text-muted">
              微信扫码关注，获取产品更新与文章推送
            </p>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="mt-1 rounded-lg border border-ink/15 px-4 py-1.5 text-[12px] font-medium text-ink/70 transition-colors hover:bg-paper hover:text-ink"
            >
              关闭
            </button>
          </div>
        </div>
      )}
    </>
  )
}

export default function App() {
  const featured = projects.filter((p) => p.tier === 'featured')
  const flagship = featured[0]
  const featuredDuo = featured.slice(1)
  const moreTools = projects.filter((p) => p.tier === 'more')

  return (
    <div className="paper min-h-screen">
      {/* Minimal Studio Masthead */}
      <header className="sticky top-0 z-30 border-b border-ink/[0.08] bg-paper/85 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-[1120px] items-center justify-between px-5 sm:px-8">
          <a href="#top" className="flex items-baseline gap-2 text-ink">
            <span className="font-serif text-[21px] font-semibold tracking-tight">
              {profile.nameEn}
            </span>
            <span className="text-[12px] text-muted">/ {profile.name}</span>
          </a>

          <nav className="flex items-center gap-5 text-[13px] text-ink/70 sm:gap-7">
            <a href="#featured" className="hidden hover:text-ink sm:inline">
              重点作品
            </a>
            <a href="#tools" className="hidden hover:text-ink sm:inline">
              工具与开源
            </a>
            <a
              href={profile.blog}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-ink"
            >
              博客 ↗
            </a>
            <a
              href={profile.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-ink"
            >
              GitHub ↗
            </a>
          </nav>
        </div>
      </header>

      <div id="top" className="mx-auto max-w-[1120px] px-5 pb-16 pt-10 sm:px-8 sm:pt-14">
        {/* Studio Editorial Hero */}
        <section className="grid grid-cols-1 items-center gap-8 border-b border-ink/[0.1] pb-12 lg:grid-cols-12 lg:gap-12 lg:pb-14">
          <div className="flex flex-col gap-5 lg:col-span-8">
            <div className="flex items-center gap-2.5">
              <span className="h-0.5 w-6 bg-vermilion" aria-hidden="true" />
              <span className="text-[12px] font-semibold tracking-wider text-vermilion">
                独立开发 · AI 编程与工程效能
              </span>
            </div>

            <h1 className="text-[32px] font-bold leading-[1.15] tracking-tight text-ink sm:text-[42px]">
              {profile.name}
              <span className="ml-3 font-serif text-[28px] font-medium italic text-muted sm:text-[36px]">
                {profile.nameEn}
              </span>
            </h1>

            <p className="max-w-[580px] text-[17px] font-medium leading-relaxed text-ink/90 sm:text-[19px]">
              {profile.slogan}
            </p>

            <p className="max-w-[560px] text-[14px] leading-relaxed text-muted">
              {profile.bio} 喜欢做安静、克制、解决真实小问题的独立软件与效率工具。
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={profile.blog}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-ink px-5 text-[13px] font-semibold text-paper-card transition-colors hover:bg-ink/85"
              >
                阅读博客
                <span aria-hidden="true">→</span>
              </a>

              <div className="flex items-center gap-2">
                <SocialLink href={profile.social.github} label="GitHub">
                  <IconGitHub className="h-[18px] w-[18px]" />
                </SocialLink>
                <WechatButton>
                  <IconWechat className="h-[18px] w-[18px]" />
                </WechatButton>
                <SocialLink href={profile.social.jike} label="即刻">
                  <IconJike className="h-[18px] w-[18px]" />
                </SocialLink>
                <SocialLink href={profile.social.xiaohongshu} label="小红书">
                  <IconXiaohongshu className="h-[18px] w-[18px]" />
                </SocialLink>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-5 lg:col-span-4 lg:flex-col lg:items-end lg:text-right">
            <div className="h-24 w-24 shrink-0 overflow-hidden rounded-2xl border border-ink/[0.12] bg-paper-card p-1 shadow-sm sm:h-28 sm:w-28 lg:h-40 lg:w-40">
              <img
                src={profile.avatar}
                alt={profile.name}
                className="h-full w-full rounded-xl object-cover"
              />
            </div>

            <a
              href={flagship.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col gap-1 rounded-xl border border-ink/[0.1] bg-paper-card/85 px-4 py-3 text-left transition-colors hover:border-vermilion/40 lg:w-full lg:max-w-[260px]"
            >
              <span className="text-[11px] font-semibold text-vermilion">
                正在打磨 · 即将上架
              </span>
              <span className="text-[13px] font-semibold text-ink group-hover:text-vermilion">
                日轨 Dayline →
              </span>
              <span className="text-[12px] text-muted">
                用多轨时间轴自动记录并回顾每一天
              </span>
            </a>
          </div>
        </section>

        <main className="mt-12 flex flex-col gap-14 sm:mt-14 sm:gap-16">
          {/* 01 Featured Works */}
          <section id="featured" className="flex flex-col gap-6 scroll-mt-20">
            <SectionHeader
              index="01"
              title="重点作品"
              subtitle="持续投入的独立产品与内容平台"
            />

            {flagship && <FlagshipCard project={flagship} />}

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {featuredDuo.map((project) => (
                <FeaturedCard key={project.id} project={project} />
              ))}
            </div>
          </section>

          {/* 02 Tools & Open Source */}
          <section id="tools" className="flex flex-col gap-6 scroll-mt-20">
            <SectionHeader
              index="02"
              title="工具与开源"
              subtitle="浏览器小工具、命令行与开发辅助扩展"
            />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {moreTools.map((project) => (
                <ToolCard key={project.id} project={project} />
              ))}

              <a
                href={profile.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-[210px] flex-col justify-between rounded-xl border border-dashed border-ink/20 bg-paper-card/45 p-5 transition-colors hover:border-ink/40 hover:bg-paper-card"
              >
                <div className="flex flex-col gap-2">
                  <span className="text-[11px] font-semibold tracking-wider text-muted">
                    GITHUB ARCHIVE
                  </span>
                  <h3 className="text-[16px] font-semibold text-ink">
                    更多代码与实验项目
                  </h3>
                  <p className="text-[13px] leading-relaxed text-muted">
                    在 GitHub 查看其余脚本、工作流与开源仓库。
                  </p>
                </div>
                <span className="text-[13px] font-semibold text-ink/75 group-hover:text-vermilion">
                  前往 GitHub @chess99 →
                </span>
              </a>
            </div>
          </section>

          {/* 03 Writing & Blog Band */}
          <section className="rounded-2xl border border-ink/[0.1] bg-paper-card p-6 shadow-sm sm:flex sm:items-center sm:justify-between sm:gap-8 sm:p-8">
            <div className="flex flex-col gap-1.5">
              <span className="text-[12px] font-semibold tracking-wider text-vermilion">
                WRITING · 写作与笔记
              </span>
              <h2 className="text-[19px] font-semibold tracking-tight text-ink">
                在博客记录 AI 编程实践与工程思考
              </h2>
              <p className="text-[13.5px] text-muted">
                从日常工作流拆解到独立产品手记，沉淀长期可复用的方法论。
              </p>
            </div>
            <a
              href={profile.blog}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex h-10 shrink-0 items-center gap-1.5 rounded-xl border border-ink/20 bg-paper px-5 text-[13px] font-semibold text-ink transition-colors hover:border-ink/40 hover:bg-white sm:mt-0"
            >
              前往 blog.cearl.cc →
            </a>
          </section>
        </main>

        {/* Colophon Footer */}
        <footer className="mt-14 flex flex-col justify-between gap-4 border-t border-ink/[0.1] pt-6 text-[12.5px] text-muted sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {profile.name}（{profile.nameEn}）·{' '}
            {profile.domain}
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href="https://dayline.cearl.cc/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-ink"
            >
              日轨 Dayline
            </a>
            <a
              href="https://read.cearl.cc/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-ink"
            >
              晨笙阅读
            </a>
            <a
              href="https://cearl.cc/signature-composer/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-ink"
            >
              逐字签名
            </a>
            <a
              href={profile.blog}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-ink"
            >
              博客
            </a>
          </div>
        </footer>
      </div>
    </div>
  )
}
