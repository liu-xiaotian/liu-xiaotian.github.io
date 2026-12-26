import Link from 'next/link'
import { formatPostDate, getAllPosts } from '@/lib/posts'

export default function HomePage() {
  const latestPosts = getAllPosts().slice(0, 5)

  return (
    <>
      <h1>xiaotian's Blog</h1>

      <h2>最新文章</h2>

      {latestPosts.map((post) => (
        <article key={post.slug}>
          <h3>
            <Link href={`/posts/${post.slug}/`}>{post.title}</Link>
          </h3>

          <time>{formatPostDate(post.date)}</time>

          {post.description && <p>{post.description}</p>}
        </article>
      ))}
    </>
  )
}
