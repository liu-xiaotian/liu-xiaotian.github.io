import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import {
  formatPostDate,
  getAllPosts,
  getPostBySlug,
  renderMarkdown,
} from '@/lib/posts'

export const dynamicParams = false

export function generateStaticParams() {
  return getAllPosts().map((post) => ({
    slug: post.slug,
  }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const post = getPostBySlug(slug)

  return {
    title: post?.title ?? '文章',
  }
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = getPostBySlug(slug)

  if (!post) {
    notFound()
  }

  const html = await renderMarkdown(post.content)

  return (
    <article className='post'>
      <h1>{post.title}</h1>

      <time>{formatPostDate(post.date)}</time>

      <hr />

      <div className='post-content' dangerouslySetInnerHTML={{ __html: html }} />
    </article>
  )
}
