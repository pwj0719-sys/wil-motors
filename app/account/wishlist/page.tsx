'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useAuth } from '@/context/AuthContext'
import AccountSidebar from '@/components/auth/AccountSidebar'
import { PageContainer, PageHero, EmptyState } from '@/components/ui'
import ProductCard from '@/components/product/ProductCard'
import { getAllProducts } from '@/lib/utils'

export default function WishlistPage() {
  const { user, isAuthenticated, isLoading } = useAuth()
  const router = useRouter()
  useEffect(() => { if (!isLoading && !isAuthenticated) router.push('/login') }, [isLoading, isAuthenticated, router])
  if (isLoading || !user) return null

  const wishlist = getAllProducts().filter(p => user.wishlist.includes(p.id))

  return (
    <>
      <PageHero title="收藏商品" eyebrow="WISHLIST" subtitle={`共 ${wishlist.length} 件`} />
      <PageContainer>
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <AccountSidebar />
          <div className="lg:col-span-3">
            {wishlist.length === 0 ? (
              <EmptyState icon="♡" title="收藏清單是空的" description="去瀏覽商品並加入收藏"
                action={<Link href="/products" className="inline-flex items-center px-5 py-2.5 rounded-lg text-sm font-medium text-white"
                  style={{ background: 'linear-gradient(135deg,#f97316,#ea580c)' }}>瀏覽商品</Link>} />
            ) : (
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                {wishlist.map(p => <ProductCard key={p.id} product={p} />)}
              </div>
            )}
          </div>
        </div>
      </PageContainer>
    </>
  )
}
