import type { Metadata } from 'next'
import Link from 'next/link'
import './globals.css'

export const metadata: Metadata = {
  title: { default: 'Croon starter', template: '%s · Croon starter' },
  description: 'A Next.js site whose content comes from Croon.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="header">
          <Link className="header__brand" href="/">
            Croon starter
          </Link>
          <nav>
            <Link href="/blog">Blog</Link>
          </nav>
        </header>
        <main className="main">{children}</main>
        <footer className="footer">
          Content from <a href="https://croon.dev">Croon</a>, a headless CMS for PHP hosting.
        </footer>
      </body>
    </html>
  )
}
