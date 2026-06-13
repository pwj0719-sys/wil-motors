'use client'

import { useState, useMemo } from 'react'
import ProductCard from '@/components/product/ProductCard'
import { PageHero, PageContainer, EmptyState } from '@/components/ui'
import { getAllProducts } from '@/lib/utils'
import type { ProductCategory } from '@/types'

const CATS: (ProductCategory | '全部')[] = ['全部', '機車整車', '零配件', '安全帽', '租車', '其他']

export default function ProductsPage() {
  const all  = getAllProducts()
  const [cat, setCat]   = useState<ProductCategory | '全部'>('全部')
  const [sort, setSort] = useState<'default' | 'asc' | 'desc'>('default')
  const [q, setQ]       = useState('')

  const list = useMemo(() => {
    let r = all
    if (cat !== '全部') r = r.filter(p => p.category === cat)
    if (q.trim()) r = r.filter(p => p.name.includes(q) || p.description.includes(q))
    if (sort === 'asc')  r = [...r].sort((a,b) => (a.salePrice ?? a.price) - (b.salePrice ?? b.price))
    if (sort === 'desc') r = [...r].sort((a,b) => (b.salePrice ?? b.price) - (a.salePrice ?? a.price))
    return r
  }, [all, cat, sort, q])

  return (
    <>
      <PageHero title="商品目錄" eyebrow="PRODUCTS" subtitle={`共 ${list.length} 件商品`} />
      <PageContainer>
        {/* Filter bar */}
        <div className="flex flex-col sm:flex-row gap-3 mb-8">
          <div className="flex flex-wrap gap-2 flex-1">
            {CATS.map(c => (
              <button key={c} onClick={() => setCat(c)}
                className="px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200"
                style={{
                  background: cat === c ? 'linear-gradient(135deg,#f97316,#ea580c)' : 'var(--bg-elevated)',
                  color: cat === c ? '#fff' : 'var(--text-muted)',
                  border: `1px solid ${cat === c ? 'transparent' : 'var(--border-light)'}`,
                }}>
                {c}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <input type="text" placeholder="搜尋商品…" value={q} onChange={e => setQ(e.target.value)}
              className="text-sm text-white placeholder-neutral-600 rounded-lg px-3 py-1.5 outline-none w-36"
              style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-light)' }}
            />
            <select value={sort} onChange={e => setSort(e.target.value as typeof sort)}
              className="text-sm text-white rounded-lg px-3 py-1.5 outline-none"
              style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-light)' }}>
              <option value="default">預設</option>
              <option value="asc">價格↑</option>
              <option value="desc">價格↓</option>
            </select>
          </div>
        </div>

        {list.length === 0
          ? <EmptyState icon="🔍" title="找不到商品" description="請嘗試其他關鍵字或分類" />
          : <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {list.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
        }
      </PageContainer>
    </>
  )
}
