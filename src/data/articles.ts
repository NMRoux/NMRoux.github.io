import testArticleMarkdown from '../content/articles/test-article.md?raw'

export interface Article {
  id: string
  slug: string
  title: string
  subtitle: string
  topic: string
  publishedAt: string
  readTime: string
  excerpt: string
  tags: readonly string[]
  markdown: string
}

export const articles: readonly Article[] = [
  {
    id: '01',
    slug: 'calibrating-probabilities-in-production',
    title: 'Calibrating Probabilities in Production Models',
    subtitle: 'Notes on reliability curves, chronological backtesting, and why headline accuracy hides tail risk.',
    topic: 'Test Article · Machine Learning',
    publishedAt: 'December 2026',
    readTime: '5 min read',
    excerpt:
      'A sample long-form Markdown article demonstrating comfortable reading typography, structured data tables, callout quotes, and formatted Python snippets.',
    tags: ['Calibration', 'Backtesting', 'MLOps', 'Python'],
    markdown: testArticleMarkdown,
  },
]
