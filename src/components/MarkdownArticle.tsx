import type { Components } from 'react-markdown'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

const components: Components = {
  h1: ({ children }) => (
    <h1 className="mt-10 mb-5 font-display text-3xl leading-[1.12] tracking-[-0.03em] text-ink text-balance sm:text-4xl">
      {children}
    </h1>
  ),
  h2: ({ children }) => (
    <h2 className="mt-12 mb-4 border-t border-line pt-7 font-display text-[1.75rem] leading-[1.18] tracking-[-0.03em] text-ink text-balance first:mt-0 first:border-t-0 first:pt-0 sm:text-[2rem]">
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 className="mt-9 mb-3 font-display text-xl leading-snug tracking-[-0.02em] text-ink sm:text-2xl">
      {children}
    </h3>
  ),
  h4: ({ children }) => (
    <h4 className="mt-7 mb-2 text-base font-semibold tracking-[-0.01em] text-ink">
      {children}
    </h4>
  ),
  p: ({ children }) => (
    <p className="my-5 text-[16.5px] leading-[1.82] text-ink/90 sm:text-[17px]">
      {children}
    </p>
  ),
  strong: ({ children }) => <strong className="font-semibold text-ink">{children}</strong>,
  em: ({ children }) => <em className="italic text-ink">{children}</em>,
  a: ({ href, children }) => {
    const isExternal = typeof href === 'string' && /^https?:\/\//i.test(href)
    return (
      <a
        href={href}
        target={isExternal ? '_blank' : undefined}
        rel={isExternal ? 'noopener noreferrer' : undefined}
        className="font-medium text-ink underline decoration-signal underline-offset-4 transition-colors duration-150 hover:text-signal"
      >
        {children}
      </a>
    )
  },
  ul: ({ children }) => (
    <ul className="my-5 list-disc space-y-2.5 pl-6 text-[16.5px] leading-[1.78] text-ink/90 marker:text-signal sm:text-[17px]">
      {children}
    </ul>
  ),
  ol: ({ children }) => (
    <ol className="my-5 list-decimal space-y-2.5 pl-6 text-[16.5px] leading-[1.78] text-ink/90 marker:font-mono marker:text-sm marker:text-signal sm:text-[17px]">
      {children}
    </ol>
  ),
  li: ({ children }) => <li className="pl-1">{children}</li>,
  blockquote: ({ children }) => (
    <blockquote className="my-8 border-y border-line bg-stone/50 px-6 py-5 text-ink [&>p]:my-2 [&>p]:font-display [&>p]:text-[1.15rem] [&>p]:leading-[1.65] [&>p]:italic [&>p]:text-ink/95">
      {children}
    </blockquote>
  ),
  hr: () => <hr className="my-10 border-0 border-t border-line" />,
  code: ({ className, children, ...props }) => {
    const match = /language-(\w+)/.exec(className || '')
    const isBlock = Boolean(match) || (typeof children === 'string' && children.includes('\n'))

    if (!isBlock) {
      return (
        <code
          className="border border-line/80 bg-stone/75 px-1.5 py-0.5 font-mono text-[0.875em] text-ink"
          {...props}
        >
          {children}
        </code>
      )
    }

    return (
      <code className="block font-mono text-[13.5px] leading-[1.7] text-[#ece8dd]" {...props}>
        {children}
      </code>
    )
  },
  pre: ({ children }) => {
    let language = ''
    if (
      children &&
      typeof children === 'object' &&
      'props' in children &&
      children.props &&
      typeof children.props === 'object' &&
      'className' in children.props &&
      typeof children.props.className === 'string'
    ) {
      const match = /language-(\w+)/.exec(children.props.className)
      if (match) language = match[1]
    }

    return (
      <div className="my-7 overflow-hidden border border-ink/20 bg-[#23251f]">
        {language && (
          <div className="flex items-center justify-between border-b border-white/10 px-4 py-2 font-mono text-[11px] tracking-[0.08em] text-[#b9b8a9]">
            <span>{language}</span>
          </div>
        )}
        <pre className="overflow-x-auto px-5 py-4">{children}</pre>
      </div>
    )
  },
  table: ({ children }) => (
    <div className="my-8 overflow-x-auto border-y border-line">
      <table className="w-full border-collapse text-left text-sm tabular-nums">{children}</table>
    </div>
  ),
  thead: ({ children }) => <thead className="border-b border-line bg-stone/60">{children}</thead>,
  tbody: ({ children }) => <tbody className="divide-y divide-line/80">{children}</tbody>,
  tr: ({ children }) => <tr className="transition-colors duration-150 hover:bg-stone/35">{children}</tr>,
  th: ({ children, style }) => (
    <th
      style={style}
      className="px-3.5 py-3 font-mono text-xs font-medium tracking-[0.06em] whitespace-nowrap text-signal"
    >
      {children}
    </th>
  ),
  td: ({ children, style }) => (
    <td style={style} className="px-3.5 py-3 text-sm text-ink/90">
      {children}
    </td>
  ),
}

export function MarkdownArticle({ content }: { content: string }) {
  return (
    <div className="min-w-0">
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
        {content}
      </ReactMarkdown>
    </div>
  )
}
