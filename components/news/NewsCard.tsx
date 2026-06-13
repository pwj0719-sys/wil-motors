'use client'

import Link from 'next/link'
import Image from 'next/image'
import type { NewsArticle } from '@/types'
import { formatDate } from '@/lib/utils'

export default function NewsCard({ article }: { article: NewsArticle }) {
  return (
    <Link
      href={`/news/${article.slug}`}
      className="group flex flex-col overflow-hidden rounded-xl transition-all duration-300 hover:-translate-y-1"
      style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)' }}
      onMouseEnter={e => (e.currentTarget as HTMLElement).style.borderColor = 'rgba(249,115,22,0.25)'}
      onMouseLeave={e => (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)'}
    >
      <div className="relative aspect-video overflow-hidden" style={{ background: 'var(--bg-overlay)' }}>
        <Image src={article.coverImage} alt={article.title} fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width:640px) 100vw,(max-width:1024px) 50vw,33vw" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"/>
        <span className="absolute top-3 left-3 text-white text-[10px] font-medium px-2 py-0.5 rounded-md"
          style={{ background: 'rgba(249,115,22,0.85)' }}>
          {article.category}
        </span>
      </div>
      <div className="p-4 flex flex-col gap-2">
        <p className="text-[11px]" style={{ color: 'var(--text-muted)' }}>{formatDate(article.publishedAt)}</p>
        <h3 className="text-white text-sm font-medium line-clamp-2 leading-snug group-hover:text-orange-400 transition-colors duration-200">
          {article.title}
        </h3>
        <p className="text-xs leading-relaxed line-clamp-2" style={{ color: 'var(--text-muted)' }}>{article.excerpt}</p>
      </div>
    </Link>
  )
}
