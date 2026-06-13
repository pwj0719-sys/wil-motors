'use client'

import Link from 'next/link'
import { SectionTitle } from '@/components/ui'
import ProductCard from '@/components/product/ProductCard'
import NewsCard from '@/components/news/NewsCard'
import DeliveryCard from '@/components/delivery/DeliveryCard'
import { getFeaturedProducts, getFeaturedNews, getFeaturedDeliveries } from '@/lib/utils'
import { siteConfig } from '@/lib/site-config'

export default function HomePage() {
  const products   = getFeaturedProducts()
  const news       = getFeaturedNews()
  const deliveries = getFeaturedDeliveries()

  return (
    <div>
      {/* ── HERO ────────────────────────────────────────── */}
      <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
        style={{ background: 'var(--bg-base)' }}>

        {/* Background atmosphere */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Center glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full opacity-[0.04]"
            style={{ background: 'radial-gradient(circle, #f97316, transparent 70%)' }} />
          {/* Grid overlay */}
          <div className="absolute inset-0 opacity-[0.015]"
            style={{ backgroundImage: 'linear-gradient(rgba(249,115,22,1) 1px, transparent 1px), linear-gradient(90deg, rgba(249,115,22,1) 1px, transparent 1px)', backgroundSize: '80px 80px' }} />
          {/* Vignette */}
          <div className="absolute inset-0"
            style={{ background: 'radial-gradient(ellipse at center, transparent 40%, rgba(5,5,5,0.9) 100%)' }} />
        </div>

        {/* Hero content */}
        <div className="relative z-10 text-center px-5 sm:px-8 max-w-4xl mx-auto pt-24">
          {/* Eyebrow */}
          <div
            className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-8"
            style={{ background: 'rgba(249,115,22,0.08)', border: '1px solid rgba(249,115,22,0.15)' }}
          >
            <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: 'var(--accent)' }} />
            <span className="text-xs font-medium tracking-widest" style={{ color: 'var(--accent)' }}>
              台中 · 機車專業行
            </span>
          </div>

          {/* Brand name */}
          <h1 className="font-black tracking-tight mb-4 leading-none">
            <span
              className="block text-7xl sm:text-9xl"
              style={{
                background: 'linear-gradient(135deg, #ffffff 0%, #f5f5f5 40%, rgba(255,255,255,0.6) 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              WIL
            </span>
            <span
              className="block text-4xl sm:text-5xl mt-1"
              style={{
                background: 'linear-gradient(135deg, #f97316 0%, #fb923c 50%, #fdba74 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              MOTORS
            </span>
          </h1>

          <p className="text-base sm:text-lg mb-10 max-w-lg mx-auto" style={{ color: 'var(--text-muted)' }}>
            {siteConfig.tagline}
          </p>

          {/* CTA */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/products"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-lg text-sm font-semibold text-white transition-all duration-200 hover:brightness-110 hover:scale-[1.02] active:scale-95"
              style={{ background: 'linear-gradient(135deg,#f97316,#ea580c)', boxShadow: '0 0 32px rgba(249,115,22,0.25)' }}
            >
              瀏覽商品
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
              </svg>
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-3.5 rounded-lg text-sm font-medium text-white transition-all duration-200 hover:brightness-110"
              style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}
            >
              聯絡我們
            </Link>
          </div>
        </div>

        {/* Stats bar */}
        <div className="relative z-10 w-full max-w-2xl mx-auto mt-20 px-5">
          <div
            className="grid grid-cols-3 gap-0 rounded-xl overflow-hidden"
            style={{ border: '1px solid var(--border)' }}
          >
            {[
              { value: '10+', label: '年創業經驗' },
              { value: '500+', label: '累計交車' },
              { value: '4.9★', label: '客戶評分' },
            ].map((s, i) => (
              <div
                key={s.label}
                className="flex flex-col items-center py-5"
                style={{
                  background: 'rgba(20,20,20,0.8)',
                  borderRight: i < 2 ? '1px solid var(--border)' : undefined,
                }}
              >
                <span className="text-2xl font-black" style={{ color: 'var(--accent)' }}>{s.value}</span>
                <span className="text-[11px] mt-0.5" style={{ color: 'var(--text-muted)' }}>{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <div className="w-px h-10 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.1)' }}>
            <div className="w-full h-full animate-bounce" style={{ background: 'linear-gradient(to bottom, var(--accent), transparent)' }} />
          </div>
        </div>
      </section>

      {/* ── CATEGORIES ──────────────────────────────────── */}
      <section className="py-20" style={{ borderTop: '1px solid var(--border)' }}>
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <SectionTitle eyebrow="商品分類" title="你需要的，這裡都有" center />
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
            {[
              { emoji: '🏍️', label: '機車整車', sub: '各大品牌新車', href: '/products?category=機車整車' },
              { emoji: '⚙️', label: '零配件', sub: '機油・輪胎・耗材', href: '/products?category=零配件' },
              { emoji: '⛑️', label: '安全帽', sub: 'ARAI・SHOEI等', href: '/products?category=安全帽' },
              { emoji: '🔑', label: '租車服務', sub: '日租・週租・月租', href: '/products?category=租車' },
            ].map(c => (
              <Link
                key={c.label}
                href={c.href}
                className="group flex flex-col items-center text-center p-6 rounded-xl transition-all duration-300"
                style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)' }}
                onMouseEnter={e => {
                  const el = e.currentTarget as HTMLElement
                  el.style.borderColor = 'rgba(249,115,22,0.35)'
                  el.style.background = 'rgba(249,115,22,0.04)'
                }}
                onMouseLeave={e => {
                  const el = e.currentTarget as HTMLElement
                  el.style.borderColor = 'var(--border)'
                  el.style.background = 'var(--bg-elevated)'
                }}
              >
                <div className="text-3xl mb-3 transition-transform duration-300 group-hover:scale-110">{c.emoji}</div>
                <div className="text-white text-sm font-medium mb-0.5">{c.label}</div>
                <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>{c.sub}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED PRODUCTS ───────────────────────────── */}
      <section className="py-20" style={{ borderTop: '1px solid var(--border)', background: 'var(--bg-surface)' }}>
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex items-end justify-between mb-10">
            <SectionTitle eyebrow="精選商品" title="熱門推薦" />
            <Link href="/products" className="hidden sm:flex items-center gap-1 text-xs font-medium transition-colors hover:opacity-80"
              style={{ color: 'var(--accent)' }}>
              全部商品
              <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7"/>
              </svg>
            </Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {products.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>

      {/* ── WHY US ──────────────────────────────────────── */}
      <section className="py-20" style={{ borderTop: '1px solid var(--border)' }}>
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <SectionTitle eyebrow="我們的承諾" title="為什麼選擇 WIL MOTORS" center />
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {[
              {
                icon: '🏅',
                title: '原廠認證技師',
                desc: '全體技師均取得原廠訓練認證，交車前嚴格完成全車安全檢查，讓每一位客戶都能安心騎乘。',
              },
              {
                icon: '💎',
                title: '透明報價不藏費',
                desc: '售前完整說明費用組成，無隱藏費用，分期手續費清楚列明，讓您做出最有利的決策。',
              },
              {
                icon: '🛡️',
                title: '完善售後服務',
                desc: '購車後30天免費回廠服務，建立長期保養關係，您的每一輛車都是我們持續的責任。',
              },
            ].map(i => (
              <div
                key={i.title}
                className="p-6 rounded-xl"
                style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)' }}
              >
                <div className="text-3xl mb-4">{i.icon}</div>
                <h3 className="text-white font-semibold mb-2">{i.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>{i.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── DELIVERIES ──────────────────────────────────── */}
      <section className="py-20" style={{ borderTop: '1px solid var(--border)', background: 'var(--bg-surface)' }}>
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex items-end justify-between mb-10">
            <SectionTitle eyebrow="交車紀錄" title="客戶真實見證" />
            <Link href="/deliveries" className="hidden sm:flex items-center gap-1 text-xs font-medium transition-colors hover:opacity-80"
              style={{ color: 'var(--accent)' }}>
              查看全部
              <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7"/>
              </svg>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {deliveries.map(d => <DeliveryCard key={d.id} delivery={d} />)}
          </div>
        </div>
      </section>

      {/* ── NEWS ────────────────────────────────────────── */}
      <section className="py-20" style={{ borderTop: '1px solid var(--border)' }}>
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex items-end justify-between mb-10">
            <SectionTitle eyebrow="最新動態" title="消息公告" />
            <Link href="/news" className="hidden sm:flex items-center gap-1 text-xs font-medium transition-colors hover:opacity-80"
              style={{ color: 'var(--accent)' }}>
              更多消息
              <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7"/>
              </svg>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {news.slice(0, 2).map(a => <NewsCard key={a.id} article={a} />)}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ───────────────────────────────────── */}
      <section className="py-20 relative overflow-hidden" style={{ borderTop: '1px solid var(--border)', background: 'var(--bg-surface)' }}>
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full opacity-[0.04]"
            style={{ background: 'radial-gradient(circle, #f97316, transparent 70%)' }} />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 text-center">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase mb-3" style={{ color: 'var(--accent)' }}>開始你的旅程</p>
          <h2 className="text-white text-2xl sm:text-4xl font-black tracking-tight mb-3">找到你的下一輛車</h2>
          <p className="text-sm max-w-md mx-auto mb-8" style={{ color: 'var(--text-muted)' }}>
            來店試乘或線上選購，WIL MOTORS 專業顧問全程為您服務
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/products"
              className="inline-flex items-center justify-center px-8 py-3.5 rounded-lg text-sm font-semibold text-white transition-all duration-200 hover:brightness-110"
              style={{ background: 'linear-gradient(135deg,#f97316,#ea580c)' }}>
              立即選購
            </Link>
            <a href={siteConfig.lineUrl} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-8 py-3.5 rounded-lg text-sm font-medium text-white transition-all duration-200 hover:brightness-110"
              style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}>
              LINE 諮詢
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
