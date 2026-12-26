import type { Metadata } from 'next'
import Link from 'next/link'
import './globals.css'

export const metadata: Metadata = {
  title: "xiaotian's Blog",
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico' },
    ],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN">
      <body>
        <header className='site-header'>
          <nav className='site-nav'>
            <Link href="/">首页</Link>
            <Link href="/posts/">文章</Link>
            <Link href="/about/">关于</Link>
          </nav>
        </header>
        <main className='site-main'>{children}</main>
      </body>
    </html>
  )
}
