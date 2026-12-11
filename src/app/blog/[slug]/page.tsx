import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { CroonImage } from '@/components/CroonImage'
import { getArticle, getArticles } from '@/lib/croon'
import { formatDate } from '@/lib/format'
import { seoMetadata } from '@/lib/seo'

interface Props {
  params: Promise<{ slug: string }>
}

/** Builds every published article ahead; a new slug renders on its first visit. */
export async function generateStaticParams() {
  const articles = await getArticles()

  return articles.map((article) => ({ slug: article.slug! }))
}

/** The page's `<head>`, as Croon computes it from the article's SEO field. */
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = await getArticle((await params).slug)

  return article ? seoMetadata(article.seo.meta) : {}
}

export default async function ArticlePage({ params }: Props) {
  const article = await getArticle((await params).slug)

  if (!article) notFound()

  return (
    <article className="article">
      <header>
        {article.date && (
          <p className="meta">
            <time dateTime={article.date}>{formatDate(article.date)}</time>
          </p>
        )}
        <h1>{article.title}</h1>
        {article.excerpt && <p className="lead">{article.excerpt}</p>}
      </header>
      {article.cover && (
        <CroonImage
          className="article__cover"
          asset={article.cover}
          sizes="(min-width: 800px) 760px, 100vw"
          priority
        />
      )}
      {/* Croon cleans HTML fields when they are saved, keeping only the toolbar's elements.
          A Markdown field is not cleaned: render and sanitize it on the site instead. */}
      <div className="prose" dangerouslySetInnerHTML={{ __html: article.body ?? '' }} />
      {article.author && (
        <aside className="author">
          {article.author.photo && (
            <CroonImage className="author__photo" asset={article.author.photo} sizes="64px" />
          )}
          <div>
            <p className="author__name">{article.author.name}</p>
            {article.author.bio && <p className="author__bio">{article.author.bio}</p>}
          </div>
        </aside>
      )}
    </article>
  )
}
