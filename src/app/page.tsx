import Link from 'next/link'
import { ArticleCard } from '@/components/ArticleCard'
import { getArticles, getHome } from '@/lib/croon'

export default async function HomePage() {
  const [home, articles] = await Promise.all([getHome(), getArticles(3)])

  return (
    <>
      <section className="hero">
        <h1>{home?.title ?? 'Croon starter'}</h1>
        {home?.intro && <p className="lead">{home.intro}</p>}
      </section>
      <section>
        <h2 className="section-title">Latest articles</h2>
        <div className="grid">
          {articles.map((article) => (
            <ArticleCard key={article.id} article={article} heading="h3" />
          ))}
        </div>
        <p>
          <Link className="button" href="/blog">
            All articles
          </Link>
        </p>
      </section>
    </>
  )
}
