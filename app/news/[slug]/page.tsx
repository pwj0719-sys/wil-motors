import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { getNewsBySlug, getAllNews, formatDate } from '@/lib/utils'

export async function generateStaticParams() {
  return getAllNews().map(n => ({ slug: n.slug }))
}

export default async function NewsDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const article = getNewsBySlug(slug)
  if (!article) notFound()

  return (
    <div className="pt-[60px] min-h-screen" style={{ background: 'var(--bg-base)' }}>
      <div className="py-2.5" style={{ borderBottom: '1px solid var(--border)' }}>
        <div className="max-w-4xl mx-auto px-5 sm:px-8 flex gap-2 text-xs" style={{ color: 'var(--text-muted)' }}>
          <Link href="/" className="hover:text-white transition-colors">首頁</Link>
          <span>/</span>
          <Link href="/news" className="hover:text-white transition-colors">最新消息</Link>
          <span>/</span>
          <span className="text-white truncate">{article.title}</span>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-5 sm:px-8 py-10">
        <span className="inline-block text-white text-[11px] font-medium px-2.5 py-1 rounded-md mb-4"
          style={{ background: 'rgba(249,115,22,0.85)' }}>{article.category}</span>
        <h1 className="text-white text-2xl sm:text-3xl font-bold tracking-tight mb-3">{article.title}</h1>
        <p className="text-xs mb-8" style={{ color: 'var(--text-muted)' }}>{formatDate(article.publishedAt)}</p>

        <div className="relative aspect-video rounded-xl overflow-hidden mb-10" style={{ border: '1px solid var(--border)' }}>
          <Image src={article.coverImage} alt={article.title} fill className="object-cover"
            sizes="(max-width:896px) 100vw,896px" priority />
        </div>

        <div className="prose-wil max-w-none">
          {article.content.split('\n').map((para, i) => {
            if (!para.trim()) return null
            if (para.startsWith('**') && para.endsWith('**'))
              return <h2 key={i}>{para.replace(/\*\*/g, '')}</h2>
            if (para.startsWith('- '))
              return <p key={i} className="pl-4 border-l-2 border-orange-500/30">{para.slice(2)}</p>
            return <p key={i}>{para}</p>
          })}
        </div>

        <div className="mt-12 pt-6" style={{ borderTop: '1px solid var(--border)' }}>
          <Link href="/news" className="text-xs transition-colors" style={{ color: 'var(--accent)' }}>← 返回最新消息</Link>
        </div>
      </div>
    </div>
  )
}
