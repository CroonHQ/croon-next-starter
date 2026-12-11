import 'server-only'
import type {
  ArticleRecord,
  HomeRecord,
  RecordList,
  SingletonResponse,
  WithIncluded,
} from './croon.types'

/** An article as the pages read it: with its author as a record. */
export type Article = WithIncluded<ArticleRecord, 'author'>

/**
 * Reads Croon's Content API on the server, so the token never reaches the
 * browser. Each read carries a cache tag per model it reads, which the
 * webhook expires when one of them changes, and is kept at most an hour.
 */
async function croonFetch<T>(path: string, models: string[]): Promise<T> {
  const response = await fetch(`${process.env.CROON_URL}/api/content/${path}`, {
    headers: { Authorization: `Bearer ${process.env.CROON_CONTENT_TOKEN}` },
    next: { tags: models.map((model) => `croon-${model}`), revalidate: 3600 },
  })

  if (!response.ok) throw new Error(`Croon answered ${response.status} for ${path}`)

  return (await response.json()) as T
}

/** The home page's singleton, or null while it has no published record. */
export async function getHome(): Promise<HomeRecord | null> {
  const { data } = await croonFetch<SingletonResponse<HomeRecord>>('home', ['home'])

  return data
}

/** The newest articles with their authors; every one when `limit` is left out. */
export async function getArticles(limit?: number): Promise<Article[]> {
  const articles: Article[] = []
  // The Content API answers at most 100 records at a time.
  const pageSize = Math.min(limit ?? 100, 100)
  let total = 1

  for (let offset = 0; offset < total && (!limit || articles.length < limit); offset += pageSize) {
    const page = await croonFetch<RecordList<Article>>(
      `article?sort=-date&include=author&limit=${pageSize}&offset=${offset}`,
      ['article', 'author'],
    )

    articles.push(...page.data.filter((article) => article.slug))
    total = page.meta.total
  }

  return limit ? articles.slice(0, limit) : articles
}

/** One article by its slug, or null when none is published with it. */
export async function getArticle(slug: string): Promise<Article | null> {
  const page = await croonFetch<RecordList<Article>>(
    `article?filter[slug]=${encodeURIComponent(slug)}&include=author&limit=1`,
    ['article', 'author'],
  )

  return page.data[0] ?? null
}
