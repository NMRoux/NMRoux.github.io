import { Fragment, useRef, useState } from 'react'
import type { CSSProperties, FormEvent } from 'react'
import {
  capabilities,
  categories,
  credentials,
  profile,
  projectArt,
  projects,
  skills,
  socialLinks,
} from './data/portfolio'
import type { Category, Project } from './data/portfolio'
import { articles } from './data/articles'
import type { Article } from './data/articles'
import { MarkdownArticle } from './components/MarkdownArticle'

type Filter = 'All projects' | Category

const filters: readonly Filter[] = ['All projects', ...categories]

const container = 'mx-auto w-full max-w-[1360px] px-6 sm:px-10 lg:px-[72px]'
const primary =
  'inline-flex min-h-11 items-center justify-center gap-2.5 bg-ink px-5 py-2.5 text-sm font-medium whitespace-nowrap shrink-0 text-canvas transition-colors duration-150 hover:bg-signal'
const secondary =
  'inline-flex min-h-11 items-center justify-center gap-2.5 border border-signal px-5 py-2.5 text-sm font-medium whitespace-nowrap shrink-0 text-ink transition-colors duration-150 hover:bg-stone'
const field =
  'mt-2 block min-h-11 w-full border border-[#8e8b7e] bg-canvas/55 px-3.5 py-2.5 text-base text-ink placeholder:text-muted/80'
const indexType = 'font-mono text-xs tracking-[0.12em] tabular-nums text-signal'
const titleType = 'font-display text-[clamp(2.25rem,4.4vw,3.75rem)] leading-[1.08] tracking-[-0.045em] text-balance'

const contours = Array.from({ length: 6 }, (_, level) => {
  function outline(scattered: boolean) {
    const scale = 1 - level * 0.117
    const points = Array.from({ length: 81 }, (_, index) => {
      const angle = (index * Math.PI) / 40
      const variation = 1 + 0.12 * Math.sin(angle * 3 + level * 0.18) + 0.05 * Math.cos(angle * 5)
      const x = 320 + level * 9 + Math.cos(angle) * 258 * scale * variation
      const y = 147 - level * 3 + Math.sin(angle) * 89 * scale * variation - (x - 320) * 0.22
      const noise = scattered
        ? (1 - level * 0.08) * (7 * Math.sin(angle * 21 + level) + 6 * Math.cos(angle * 13))
        : 0
      return `${(x + noise * Math.cos(angle)).toFixed(1)} ${(y + noise).toFixed(1)}`
    })
    return `M ${points.join(' L ')} Z`
  }
  return { end: outline(false), start: outline(true), delay: level * 65 }
})

const fieldMarks = Array.from({ length: 92 }, (_, index) => ({
  x: 24 + ((index * 163) % 589),
  y: 30 + ((index * 67 + Math.floor(index / 7) * 23) % 236),
  length: index % 6 === 0 ? 4 : 1,
}))

function ContourField() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 640 290"
      preserveAspectRatio="xMidYMid meet"
      className="pointer-events-none absolute -top-5 right-0 -z-10 h-[calc(100%+2.5rem)] w-full text-[#7d846e] opacity-65 md:-top-10 md:h-[calc(100%+4.5rem)] md:w-[73%] md:max-w-[800px] md:opacity-100"
    >
      <defs>
        <radialGradient id="contour-ink">
          <stop offset="0" stopColor="#7d846e" stopOpacity=".49" />
          <stop offset=".68" stopColor="#7d846e" stopOpacity=".31" />
          <stop offset="1" stopColor="#7d846e" stopOpacity=".09" />
        </radialGradient>
      </defs>
      <g fill="none" strokeLinecap="round">
        <path
          d={fieldMarks.map(({ x, y, length }) => `M${x} ${y}l${length} ${length > 1 ? -1 : 0}`).join(' ')}
          stroke="currentColor"
          strokeWidth="1.3"
          className="opacity-[0.14] motion-safe:animate-field-grain"
        />
        {contours.map(({ start, end, delay }) => (
          <path
            key={delay}
            d={end}
            pathLength={100}
            stroke="url(#contour-ink)"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
            className="motion-safe:animate-contour-resolve"
            style={
              {
                '--contour-start': `path("${start}")`,
                '--contour-end': `path("${end}")`,
                animationDelay: `${delay}ms`,
              } as CSSProperties
            }
          />
        ))}
      </g>
    </svg>
  )
}

function Icon({
  name,
  size = 18,
}: {
  name: 'arrow' | 'diagonal' | 'down' | 'download' | 'menu' | 'close'
  size?: number
}) {
  const paths = {
    arrow: 'M4 12h15m-6-6 6 6-6 6',
    diagonal: 'M6 18 18 6M7 6h11v11',
    down: 'M12 4v15m-6-6 6 6 6-6',
    download: 'M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4',
    menu: 'M4 6h16M4 12h16M4 18h16',
    close: 'm6 6 12 12M18 6 6 18',
  }
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[name]} />
    </svg>
  )
}

function SectionLabel({ children }: { children: string }) {
  return <div className={indexType}>{children}</div>
}

function StudyFrame({
  src,
  alt,
  fallbackLabel,
  className,
  eager = false,
  reveal = false,
  toned = false,
  onReady,
}: {
  src: string
  alt: string
  fallbackLabel: string
  className: string
  eager?: boolean
  reveal?: boolean
  toned?: boolean
  onReady?: () => void
}) {
  const [failed, setFailed] = useState(false)
  return (
    <div className={`relative isolate overflow-hidden bg-stone ${className}`}>
      {failed ? (
        <div
          role="img"
          aria-label={alt}
          className="grid size-full place-items-center bg-gradient-to-br from-stone to-[#dfdacf] p-6 text-center"
        >
          <span className="font-display text-lg text-muted">{fallbackLabel}</span>
        </div>
      ) : (
        <>
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            loading={eager ? 'eager' : 'lazy'}
            fetchPriority={eager ? 'high' : undefined}
            onLoad={onReady}
            onError={() => setFailed(true)}
            className={`block size-full object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-gallery motion-safe:group-hover:scale-[1.03] motion-safe:group-has-[:focus-visible]:scale-[1.03] ${
              toned ? 'sepia-[0.16] saturate-[0.76] contrast-[0.96] brightness-[0.96]' : ''
            } ${reveal ? 'motion-safe:animate-print-reveal' : ''}`}
          />
          {toned && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[#565e48]/[0.1] mix-blend-multiply"
            />
          )}
        </>
      )}
    </div>
  )
}

function downloadCV() {
  const educationLines = credentials
    .map(item => `${item.title} | ${item.institution} (${item.kind})\n${item.url}`)
    .join('\n\n')
  const capabilityLines = capabilities
    .map(item => `${item.id}. ${item.title}\n${item.description}`)
    .join('\n\n')
  const projectLines = projects
    .map(item => `${item.id}. ${item.name} [${item.category}]\n${item.summary}\nTools: ${item.tools.join(', ')}\n${item.repoUrl}`)
    .join('\n\n')
  const socialLines = socialLinks.map(item => `${item.name}: ${item.url}`).join('\n')

  const content = [
    `${profile.name.toUpperCase()}`,
    `${profile.role}`,
    `${profile.tagline}`,
    '',
    'PROFILE',
    profile.bioPrimary,
    '',
    profile.bioSecondary,
    '',
    'EDUCATION & CREDENTIALS',
    educationLines,
    '',
    'CAPABILITIES',
    capabilityLines,
    '',
    'SKILLS',
    skills.join(', '),
    '',
    'SELECTED PROJECTS',
    projectLines,
    '',
    'PROFILES',
    socialLines,
    '',
  ].join('\n')

  const file = new Blob([content], { type: 'text/plain;charset=utf-8' })
  const url = URL.createObjectURL(file)
  const link = document.createElement('a')
  link.href = url
  link.download = 'Nicolas-Roux-CV.txt'
  link.click()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}

function ContactForm() {
  const [draft, setDraft] = useState('')
  const [status, setStatus] = useState('')

  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = String(data.get('name') ?? '').trim()
    const email = String(data.get('email') ?? '').trim()
    const subject = String(data.get('subject') ?? '').trim()
    const message = String(data.get('message') ?? '').trim()

    setDraft(
      [
        `To: ${profile.name}`,
        `From: ${name} <${email}>`,
        subject ? `Subject: ${subject}` : null,
        '',
        message,
      ]
        .filter((line): line is string => line !== null)
        .join('\n'),
    )
    setStatus('Draft ready to copy. Nothing was sent or stored.')
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(draft)
      setStatus('Draft copied to clipboard.')
    } catch {
      setStatus('Could not copy automatically. Select and copy the draft below.')
    }
  }

  return (
    <form
      onSubmit={prepare}
      onChange={() => {
        if (draft) {
          setDraft('')
          setStatus('')
        }
      }}
      className="min-w-0"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-medium text-ink">
          Name
          <input className={field} name="name" autoComplete="name" placeholder="Your name" required />
        </label>
        <label className="text-sm font-medium text-ink">
          Email
          <input className={field} name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
        </label>
      </div>
      <label className="mt-5 block text-sm font-medium text-ink">
        Subject
        <input className={field} name="subject" placeholder="Project inquiry, consulting, or collaboration" />
      </label>
      <label className="mt-5 block text-sm font-medium text-ink">
        Message
        <textarea
          className={`${field} min-h-32 resize-y`}
          name="message"
          placeholder="Tell me a little about what you’re working on…"
          required
        />
      </label>
      <div className="mt-5 flex flex-wrap items-center gap-4">
        <button className={primary} type="submit">
          Prepare message <Icon name="arrow" size={16} />
        </button>
      </div>
      <p className="mt-3 text-sm text-muted" role="status">
        {status || 'Prepares a local message draft for you to copy. Nothing is sent or stored.'}
      </p>
      {draft && (
        <div className="mt-5 border-t border-line pt-5">
          <label className="block text-sm font-medium text-ink">
            Message draft
            <textarea readOnly className={`${field} min-h-32 resize-y font-mono text-sm`} value={draft} />
          </label>
          <button type="button" onClick={copy} className={`${secondary} mt-3`}>
            Copy draft
          </button>
        </div>
      )}
    </form>
  )
}

const navLinks = [
  { label: 'Projects', href: '#projects' },
  { label: 'Articles', href: '#articles' },
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'Profile', href: '#profile' },
] as const

export default function App() {
  const [heroReady, setHeroReady] = useState(false)
  const [filter, setFilter] = useState<Filter>('All projects')
  const [selectedProject, setSelectedProject] = useState<Project>(projects[0])
  const [selectedArticle, setSelectedArticle] = useState<Article>(articles[0])
  const [articleProgress, setArticleProgress] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const articleDialogRef = useRef<HTMLDialogElement>(null)
  const articleTriggerRef = useRef<HTMLButtonElement>(null)
  const articleScrollRef = useRef<HTMLDivElement>(null)

  const shownProjects =
    filter === 'All projects' ? projects : projects.filter(item => item.category === filter)

  const countFor = (category: Filter) =>
    category === 'All projects'
      ? projects.length
      : projects.filter(item => item.category === category).length

  const selectedArt = projectArt[selectedProject.art]

  function openArticle(article: Article, trigger: HTMLButtonElement) {
    articleTriggerRef.current = trigger
    setSelectedArticle(article)
    setArticleProgress(0)
    articleDialogRef.current?.showModal()
    if (articleScrollRef.current) {
      articleScrollRef.current.scrollTop = 0
    }
  }

  function handleArticleScroll() {
    const el = articleScrollRef.current
    if (!el) return
    const scrollable = el.scrollHeight - el.clientHeight
    setArticleProgress(scrollable > 0 ? Math.min(100, Math.round((el.scrollTop / scrollable) * 100)) : 0)
  }

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-20 focus:bg-canvas focus:p-3"
      >
        Skip to content
      </a>

      <header className={container}>
        <div className="relative flex h-[72px] items-center justify-between gap-8 border-b border-line">
          <a
            href="#main"
            className="inline-flex min-h-11 items-center font-display text-[22px] tracking-tight whitespace-nowrap shrink-0 text-ink"
          >
            {profile.name}
          </a>

          <nav aria-label="Main navigation" className="hidden items-center gap-8 sm:flex">
            {navLinks.map(item => (
              <a
                key={item.href}
                href={item.href}
                className="inline-flex min-h-11 items-center text-sm font-medium whitespace-nowrap shrink-0 text-ink decoration-signal underline-offset-4 transition-colors duration-150 hover:text-signal hover:underline"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#contact"
              className="hidden min-h-10 items-center justify-center gap-2 bg-ink px-4 py-2 text-sm font-medium whitespace-nowrap shrink-0 text-canvas transition-colors duration-150 hover:bg-signal sm:inline-flex"
            >
              Contact <Icon name="diagonal" size={14} />
            </a>
            <button
              type="button"
              className="grid size-11 place-items-center border border-line sm:hidden"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              onClick={() => setMenuOpen(!menuOpen)}
              onKeyDown={event => {
                if (event.key === 'Escape') setMenuOpen(false)
              }}
            >
              <Icon name={menuOpen ? 'close' : 'menu'} />
            </button>
          </div>

          <nav
            id="mobile-nav"
            aria-label="Mobile navigation"
            className={`${
              menuOpen ? 'grid' : 'hidden'
            } absolute inset-x-0 top-full z-10 border border-line bg-canvas p-2 sm:hidden`}
            onKeyDown={event => {
              if (event.key === 'Escape') {
                setMenuOpen(false)
                event.currentTarget.parentElement?.querySelector('button')?.focus()
              }
            }}
          >
            {[...navLinks, { label: 'Contact', href: '#contact' }].map(item => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-11 items-center px-3 text-sm font-medium text-ink hover:bg-stone"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main id="main" tabIndex={-1}>
        <section aria-labelledby="hero-title" className={`${container} pt-12 pb-16 sm:pt-[64px] sm:pb-[84px]`}>
          <div className="relative isolate">
            <ContourField />
            <SectionLabel>AI · Data science · Machine learning · MLOps</SectionLabel>
            <div className="mt-4 grid items-end gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,0.52fr)] md:gap-10">
              <h1
                id="hero-title"
                className="font-display text-[clamp(2.85rem,7vw,6.8rem)] leading-[0.99] tracking-[-0.058em] text-balance"
              >
                Finding value
                <br />
                <em className="relative isolate font-normal text-signal">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -z-10 hidden whitespace-nowrap text-transparent [-webkit-text-stroke:1px_#7d846e] motion-safe:block motion-safe:animate-title-register"
                  >
                    in data.
                  </span>
                  in data.
                </em>
              </h1>
              <div className="md:justify-self-end md:pb-1">
                <p className="max-w-[34ch] text-base leading-relaxed text-ink lg:text-lg">{profile.tagline}</p>
                <p className="mt-2 max-w-[36ch] text-sm leading-relaxed text-muted">{profile.heroIntro}</p>
                <a
                  href="#projects"
                  className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-semibold whitespace-nowrap text-ink underline decoration-[#8c917c] underline-offset-5 transition-colors duration-150 hover:decoration-ink"
                >
                  Explore {projects.length} completed projects <Icon name="down" size={16} />
                </a>
              </div>
            </div>
          </div>

          <figure className="mt-7 sm:mt-10">
            <StudyFrame
              src={`${import.meta.env.BASE_URL}studies/signal-field.webp`}
              alt="Fine luminous threads trace low hills across a dark, foggy landscape."
              fallbackLabel="Signal field"
              className="h-[clamp(15rem,30vw,26rem)]"
              eager
              reveal={heroReady}
              onReady={() => setHeroReady(true)}
            />
            <figcaption
              className={`mt-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-sm text-muted ${
                heroReady ? 'motion-safe:animate-caption-settle' : ''
              }`}
            >
              <span>
                <span className="mr-2 font-mono text-xs tracking-[0.1em] text-signal">Fig. 01</span>
                <em className="font-display text-base text-ink">Signal field</em>
              </span>
              <span className="font-mono text-xs text-muted">Explore · Visualize · Predict</span>
            </figcaption>
          </figure>
        </section>

        <section id="projects" aria-labelledby="projects-title" className={`${container} scroll-mt-6`}>
          <div className="border-t border-line pt-10 pb-18 sm:pt-12 sm:pb-24">
            <SectionLabel>01. Projects</SectionLabel>
            <div className="mt-3 flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
              <div>
                <h2 id="projects-title" className={titleType}>
                  Selected work
                </h2>
                <p className="mt-2 max-w-[56ch] text-sm leading-6 text-muted">
                  Completed projects spanning medical imaging, natural language processing, econometrics, cloud
                  pipelines, and biomedical engineering.
                </p>
              </div>
              <div role="group" aria-label="Filter projects by discipline" className="flex flex-wrap gap-x-5 gap-y-1">
                {filters.map(item => {
                  const active = filter === item
                  return (
                    <button
                      key={item}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setFilter(item)}
                      className={`inline-flex min-h-11 items-center gap-1.5 border-b text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                        active
                          ? 'border-signal text-ink'
                          : 'border-transparent text-muted hover:border-line hover:text-ink'
                      }`}
                    >
                      <span>{item}</span>
                      <span className="font-mono text-xs tabular-nums text-muted/85">{countFor(item)}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            <p className="sr-only" role="status">
              {shownProjects.length} {shownProjects.length === 1 ? 'project' : 'projects'} shown
            </p>

            <div className="mt-8 grid gap-x-7 gap-y-11 sm:grid-cols-2 lg:grid-cols-3">
              {shownProjects.map(item => {
                const art = projectArt[item.art]
                return (
                  <article
                    key={item.id}
                    className="group relative flex flex-col border-b border-line pb-5 transition-colors duration-150 focus-within:border-signal hover:border-signal"
                  >
                    <StudyFrame
                      src={art.src}
                      alt={art.alt}
                      fallbackLabel={item.category}
                      className="aspect-[4/3]"
                      toned
                    />
                    <div className="mt-4 flex items-center justify-between gap-3 text-xs text-muted">
                      <span className="font-mono text-signal">{item.category}</span>
                      <span className="font-mono tabular-nums text-muted">{item.id}</span>
                    </div>
                    <h3 className="mt-1.5 font-display text-[24px] leading-snug tracking-[-0.03em] text-ink">
                      <button
                        type="button"
                        aria-haspopup="dialog"
                        aria-label={`View case study: ${item.name}`}
                        onClick={event => {
                          triggerRef.current = event.currentTarget
                          setSelectedProject(item)
                          dialogRef.current?.showModal()
                        }}
                        className="flex min-h-11 w-full items-center justify-between gap-2 text-left after:absolute after:inset-0 focus-visible:after:outline-2 focus-visible:after:outline-offset-4"
                      >
                        <span>{item.name}</span>
                        <span className="shrink-0 text-signal motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-gallery motion-safe:group-hover:translate-x-1 motion-safe:group-hover:-translate-y-1 motion-safe:group-has-[:focus-visible]:translate-x-1 motion-safe:group-has-[:focus-visible]:-translate-y-1">
                          <Icon name="diagonal" size={17} />
                        </span>
                      </button>
                    </h3>
                    <p className="mt-1.5 text-sm leading-6 text-muted">{item.summary}</p>
                    <p className="mt-3 pt-1 font-mono text-xs leading-5 text-muted/90">
                      {item.tools.slice(0, 4).join(' · ')}
                    </p>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        <section id="articles" aria-labelledby="articles-title" className={`${container} scroll-mt-6`}>
          <div className="border-t border-line py-14 sm:py-20">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <SectionLabel>02. Articles</SectionLabel>
                <h2 id="articles-title" className={`${titleType} mt-3`}>
                  Writing &amp; notes
                </h2>
              </div>
              <p className="max-w-[46ch] text-sm leading-6 text-muted">
                Long-form technical essays and implementation notes rendered from Markdown in an expanded reading view.
              </p>
            </div>

            <div className="mt-10 grid gap-7 md:grid-cols-2">
              {articles.map(article => (
                <article
                  key={article.id}
                  className="group relative flex flex-col justify-between border border-line bg-stone/35 p-6 transition-colors duration-150 focus-within:border-signal hover:border-signal sm:p-8"
                >
                  <div>
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 font-mono text-xs">
                      <span className="text-signal">{article.topic}</span>
                      <span className="tabular-nums text-muted">
                        {article.publishedAt} · {article.readTime}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-[26px] leading-snug tracking-[-0.03em] text-ink text-balance sm:text-[30px]">
                      <button
                        type="button"
                        aria-haspopup="dialog"
                        aria-label={`Read article: ${article.title}`}
                        onClick={event => openArticle(article, event.currentTarget)}
                        className="flex w-full items-start justify-between gap-4 text-left after:absolute after:inset-0 focus-visible:after:outline-2 focus-visible:after:outline-offset-4"
                      >
                        <span>{article.title}</span>
                        <span className="mt-1.5 shrink-0 text-signal motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-gallery motion-safe:group-hover:translate-x-1 motion-safe:group-hover:-translate-y-1 motion-safe:group-has-[:focus-visible]:translate-x-1 motion-safe:group-has-[:focus-visible]:-translate-y-1">
                          <Icon name="diagonal" size={18} />
                        </span>
                      </button>
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-muted sm:text-base">{article.excerpt}</p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-4">
                    <p className="font-mono text-xs text-muted/90">{article.tags.join(' · ')}</p>
                    <span className="inline-flex items-center gap-1.5 text-sm font-medium whitespace-nowrap text-ink transition-colors duration-150 group-hover:text-signal">
                      Read article <Icon name="arrow" size={15} />
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="capabilities" aria-labelledby="capabilities-title" className={`${container} scroll-mt-6`}>
          <div className="border-t border-line py-14 sm:py-20">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <SectionLabel>03. Capabilities</SectionLabel>
                <h2 id="capabilities-title" className={`${titleType} mt-3`}>
                  Areas of practice
                </h2>
              </div>
              <p className="max-w-[44ch] text-sm leading-6 text-muted">
                From exploratory analysis and statistical modeling through open-source data stacks, dashboards, and
                production deployment.
              </p>
            </div>

            <div className="mt-10 grid gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
              {capabilities.map(item => (
                <div key={item.id} className="border-t border-line pt-5">
                  <div className="font-mono text-xs tabular-nums text-signal">{item.id}</div>
                  <h3 className="mt-2 font-display text-2xl leading-snug tracking-[-0.025em] text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-6 text-muted">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="profile" aria-labelledby="profile-title" className={`${container} scroll-mt-6`}>
          <div className="grid items-start gap-12 border-t border-line py-14 sm:py-20 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <div>
              <SectionLabel>04. Profile</SectionLabel>
              <h2 id="profile-title" className={`${titleType} mt-3`}>
                About me
              </h2>
              <ul aria-label="Key qualifications" className="mt-4 space-y-1 text-sm font-medium text-signal">
                {profile.highlights.map(line => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
              <p className="mt-5 max-w-[48ch] text-base leading-7 text-muted">{profile.bioPrimary}</p>
              <p className="mt-4 max-w-[48ch] text-base leading-7 text-muted">{profile.bioSecondary}</p>

              <div className="mt-7 border-t border-line pt-5">
                <div className="font-mono text-xs tracking-[0.1em] text-signal">Core stack</div>
                <p className="mt-2 max-w-[46ch] text-sm leading-7 text-ink">
                  {skills.map((skill, idx) => (
                    <Fragment key={skill}>
                      <span>{skill}</span>
                      {idx < skills.length - 1 && (
                        <span aria-hidden="true" className="mx-2 text-muted/60">
                          ·
                        </span>
                      )}
                    </Fragment>
                  ))}
                </p>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <button type="button" onClick={downloadCV} className={secondary}>
                  <Icon name="download" size={16} /> Download CV
                </button>
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium whitespace-nowrap text-ink underline decoration-signal underline-offset-4 transition-colors duration-150 hover:text-signal"
                >
                  LinkedIn career timeline <Icon name="diagonal" size={14} />
                </a>
              </div>
            </div>

            <div className="border border-line bg-stone/45 p-6 sm:p-8">
              <div>
                <div className={indexType}>Academic &amp; specialized training</div>
                <h3 className="mt-1.5 font-display text-2xl text-ink">Education &amp; credentials</h3>
                <ul className="mt-5 divide-y divide-line border-t border-line">
                  {credentials.map(item => (
                    <li key={item.title} className="py-3.5">
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-baseline justify-between gap-4 text-ink transition-colors duration-150 hover:text-signal"
                      >
                        <div>
                          <div className="font-medium">{item.title}</div>
                          <div className="mt-0.5 text-sm text-muted">
                            {item.institution} · {item.kind}
                          </div>
                        </div>
                        <span className="shrink-0 text-signal motion-safe:transition-transform motion-safe:duration-150 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5">
                          <Icon name="diagonal" size={15} />
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" aria-labelledby="contact-title" className="scroll-mt-6 border-y border-line bg-stone">
          <div className={`${container} grid items-start gap-10 py-14 sm:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16`}>
            <div>
              <SectionLabel>05. Contact</SectionLabel>
              <h2 id="contact-title" className={`${titleType} mt-3`}>
                Let’s talk.
              </h2>
              <p className="mt-4 max-w-[38ch] text-base leading-7 text-muted">
                Feel free to leave a message about a machine learning challenge, biomedical data problem, or consulting
                project—or connect directly below.
              </p>

              <div className="mt-7 border-t border-line pt-5">
                <div className={indexType}>Direct profiles</div>
                <ul className="mt-3 space-y-2">
                  {socialLinks.map(item => (
                    <li key={item.name}>
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-10 items-center gap-2 text-sm font-medium text-ink underline decoration-line underline-offset-4 transition-colors duration-150 hover:text-signal hover:decoration-signal"
                      >
                        <span>{item.name}</span>
                        <span className="font-mono text-xs text-muted">/ {item.handle}</span>
                        <Icon name="diagonal" size={14} />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <ContactForm />
          </div>
        </section>
      </main>

      <footer className={`${container} flex flex-wrap items-center justify-between gap-4 py-6`}>
        <p className="text-sm text-muted">
          © {new Date().getFullYear()} {profile.name}
        </p>
        <a
          href="#main"
          className="inline-flex min-h-11 items-center gap-2 text-sm font-medium whitespace-nowrap text-signal hover:underline"
        >
          Back to top
          <span className="rotate-180">
            <Icon name="down" size={16} />
          </span>
        </a>
      </footer>

      <dialog
        ref={dialogRef}
        onClose={() => triggerRef.current?.focus()}
        onClick={event => {
          if (event.target === event.currentTarget) dialogRef.current?.close()
        }}
        aria-labelledby="project-modal-title"
        className="m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-2xl overflow-auto border border-line bg-canvas p-0 text-ink backdrop:bg-ink/65"
      >
        <div className="relative">
          <StudyFrame
            key={selectedProject.art}
            src={selectedArt.src}
            alt={selectedArt.alt}
            fallbackLabel={selectedProject.category}
            className="h-56 sm:h-64"
            toned
          />
          <button
            type="button"
            autoFocus
            aria-label="Close project details"
            onClick={() => dialogRef.current?.close()}
            className="absolute top-3 right-3 grid size-11 place-items-center border border-line bg-canvas text-ink transition-colors duration-150 hover:bg-stone"
          >
            <Icon name="close" />
          </button>

          <div className="space-y-5 p-6 sm:p-8">
            <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs font-mono">
              <span className="text-signal">
                {selectedProject.category} · {selectedProject.id}
              </span>
              <span className="text-muted">{selectedArt.plate}</span>
            </div>

            <div>
              <h2 id="project-modal-title" className="font-display text-3xl leading-tight tracking-tight text-ink">
                {selectedProject.name}
              </h2>
              <p className="mt-1 text-base text-muted">{selectedProject.subtitle}</p>
            </div>

            <div className="space-y-4 border-t border-line pt-4">
              <div>
                <h3 className="text-sm font-semibold text-ink">Context</h3>
                <p className="mt-1 text-sm leading-7 text-muted">{selectedProject.context}</p>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-ink">Approach</h3>
                <p className="mt-1 text-sm leading-7 text-muted">{selectedProject.approach}</p>
              </div>
            </div>

            <div className="border-t border-line pt-4">
              <div className="font-mono text-xs text-signal">Methods &amp; tools</div>
              <p className="mt-1.5 font-mono text-xs leading-6 text-muted">
                {selectedProject.tools.join(' · ')}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
              <a
                href={selectedProject.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={primary}
              >
                {selectedProject.repoLabel} <Icon name="diagonal" size={15} />
              </a>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                className="min-h-11 px-3 text-sm font-medium text-muted transition-colors duration-150 hover:text-ink"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </dialog>

      <dialog
        ref={articleDialogRef}
        onClose={() => articleTriggerRef.current?.focus()}
        onClick={event => {
          if (event.target === event.currentTarget) articleDialogRef.current?.close()
        }}
        aria-labelledby="article-modal-title"
        className="m-auto h-[92dvh] max-h-[92dvh] w-[calc(100%-1.5rem)] max-w-[960px] overflow-hidden border border-line bg-canvas p-0 text-ink backdrop:bg-ink/70 sm:w-[calc(100%-3rem)]"
      >
        <div className="flex h-full flex-col">
          <div className="relative flex shrink-0 items-center justify-between gap-4 border-b border-line bg-canvas px-6 py-3.5 sm:px-10">
            <div className="min-w-0 font-mono text-xs">
              <span className="text-signal">Article {selectedArticle.id}</span>
              <span aria-hidden="true" className="mx-2 text-muted/60">
                ·
              </span>
              <span className="text-muted">{selectedArticle.topic}</span>
              <span aria-hidden="true" className="mx-2 hidden text-muted/60 sm:inline">
                ·
              </span>
              <span className="hidden tabular-nums text-muted sm:inline">{selectedArticle.readTime}</span>
            </div>

            <button
              type="button"
              autoFocus
              aria-label="Close article reader"
              onClick={() => articleDialogRef.current?.close()}
              className="inline-flex min-h-11 shrink-0 items-center gap-2 border border-line bg-canvas px-3.5 text-sm font-medium text-ink transition-colors duration-150 hover:bg-stone"
            >
              <span>Close</span>
              <Icon name="close" size={16} />
            </button>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-transparent"
            >
              <div
                className="h-full w-full origin-left bg-signal transition-transform duration-100 ease-out"
                style={{ transform: `scaleX(${articleProgress / 100})` }}
              />
            </div>
          </div>

          <div
            ref={articleScrollRef}
            onScroll={handleArticleScroll}
            className="flex-1 overflow-y-auto scroll-smooth"
          >
            <article className="mx-auto w-full max-w-[68ch] px-6 py-10 sm:px-12 sm:py-14">
              <header className="border-b border-line pb-8">
                <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1 font-mono text-xs text-muted">
                  <span className="text-signal">{selectedArticle.topic}</span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedArticle.publishedAt}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{selectedArticle.readTime}</span>
                </div>

                <h2
                  id="article-modal-title"
                  className="mt-4 font-display text-[clamp(2rem,3.8vw,3.1rem)] leading-[1.08] tracking-[-0.04em] text-ink text-balance"
                >
                  {selectedArticle.title}
                </h2>

                <p className="mt-4 text-lg leading-relaxed text-muted">{selectedArticle.subtitle}</p>

                <p className="mt-5 font-mono text-xs text-muted/90">{selectedArticle.tags.join(' · ')}</p>
              </header>

              <div className="pt-8">
                <MarkdownArticle content={selectedArticle.markdown} />
              </div>

              <footer className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
                <button
                  type="button"
                  onClick={() => articleScrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' })}
                  className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-signal hover:underline"
                >
                  Back to top
                  <span className="rotate-180">
                    <Icon name="down" size={15} />
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => articleDialogRef.current?.close()}
                  className={secondary}
                >
                  Close article
                </button>
              </footer>
            </article>
          </div>
        </div>
      </dialog>
    </>
  )
}
