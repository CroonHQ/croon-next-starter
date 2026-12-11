import Link from 'next/link'
import { CroonImage } from './CroonImage'
import { formatDate } from '@/lib/format'
import type { Article } from '@/lib/croon'

interface Props {
  article: Article
  /** The title's heading level, one below the list's own heading. */
  heading?: 'h2' | 'h3'
}

/** An article in a list: its cover, date, author, title, and excerpt. */
export function ArticleCard({ article, heading: Heading = 'h2' }: Props) {
  return (
    <article className="card">
      <Link className="card__link" href={`/blog/${article.slug}`}>
        {article.cover && (
          <CroonImage
            className="card__image"
            asset={article.cover}
            sizes="(min-width: 900px) 33vw, 100vw"
          />
        )}
        <p className="meta">
          {article.date && <time dateTime={article.date}>{formatDate(article.date)}</time>}
          {article.author?.name && <span> · {article.author.name}</span>}
        </p>
        <Heading className="card__title">{article.title}</Heading>
        {article.excerpt && <p className="card__excerpt">{article.excerpt}</p>}
      </Link>
    </article>
  )
}
