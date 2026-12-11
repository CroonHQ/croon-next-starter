import type { Metadata } from 'next'
import { ArticleCard } from '@/components/ArticleCard'
import { getArticles } from '@/lib/croon'

export const metadata: Metadata = { title: 'Blog' }

export default async function BlogPage() {
  const articles = await getArticles()

  return (
    <>
      <h1>Blog</h1>
      {articles.length > 0 ? (
        <div className="grid">
          {articles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      ) : (
        <p className="lead">No articles are published yet.</p>
      )}
    </>
  )
}
