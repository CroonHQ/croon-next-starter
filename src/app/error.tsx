'use client'

/** Shown when a page cannot be read from Croon, such as while it is being updated. */
export default function Error({ reset }: { reset: () => void }) {
  return (
    <section className="hero">
      <h1>This page could not load</h1>
      <p className="lead">The content is not available right now.</p>
      <p>
        <button className="button" type="button" onClick={reset}>
          Try again
        </button>
      </p>
    </section>
  )
}
