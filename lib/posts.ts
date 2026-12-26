import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'
import { remark } from 'remark'
import remarkGfm from 'remark-gfm'
import remarkHtml from 'remark-html'

const postsDirectory = path.join(process.cwd(), 'src/content/blog')

export type PostMeta = {
  slug: string
  title: string
  date: Date
  description?: string
  tags?: string[]
  draft: boolean
}

export type Post = PostMeta & {
  content: string
}

function parsePostFile(filename: string): Post {
  const slug = filename.replace(/\.md$/, '')
  const raw = fs.readFileSync(path.join(postsDirectory, filename), 'utf8')
  const { data, content } = matter(raw)

  return {
    slug,
    title: String(data.title ?? slug),
    date: new Date(data.date),
    description: data.description ? String(data.description) : undefined,
    tags: Array.isArray(data.tags) ? data.tags.map(String) : undefined,
    draft: Boolean(data.draft),
    content,
  }
}

export function getAllPosts(): PostMeta[] {
  return fs
    .readdirSync(postsDirectory)
    .filter((filename) => filename.endsWith('.md'))
    .map(parsePostFile)
    .filter((post) => !post.draft)
    .sort((a, b) => b.date.valueOf() - a.date.valueOf())
}

export function getPostBySlug(slug: string): Post | undefined {
  const decodedSlug = decodeURIComponent(slug)
  const filename = `${decodedSlug}.md`
  const fullPath = path.join(postsDirectory, filename)

  if (!fs.existsSync(fullPath)) {
    return undefined
  }

  const post = parsePostFile(filename)
  return post.draft ? undefined : post
}

export async function renderMarkdown(content: string): Promise<string> {
  const result = await remark().use(remarkGfm).use(remarkHtml).process(content)
  return String(result)
}

export function formatPostDate(date: Date): string {
  return date.toLocaleDateString('zh-CN')
}
