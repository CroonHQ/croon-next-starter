import Link from 'next/link'

export default function NotFound() {
  return (
    <section className="hero">
      <h1>Page not found</h1>
      <p className="lead">
        This page does not exist, or its article is not published. <Link href="/blog">See every article</Link>.
      </p>
    </section>
  )
}
