import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: '关于',
}

export default function AboutPage() {
  return (
    <>
      <h1>关于我</h1>
      <p>你好，我是小天</p>
    </>
  )
}
