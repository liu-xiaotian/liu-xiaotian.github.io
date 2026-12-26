import type { Metadata } from 'next'
import Link from 'next/link'
import { formatPostDate, getAllPosts } from '@/lib/posts'

export const metadata: Metadata = {
  title: '文章',
}

export default function PostsPage() {
  const posts = getAllPosts()

  return (
    <>
      <h1>文章</h1>

      {posts.map((post) => (
        <article key={post.slug}>
          <h2>
            <Link href={`/posts/${post.slug}/`}>{post.title}</Link>
          </h2>

          <time>{formatPostDate(post.date)}</time>

          {post.description && <p>{post.description}</p>}
        </article>
      ))}
    </>
  )
}
