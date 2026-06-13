'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useAuth } from '@/context/AuthContext'

const links = [
  { href: '/account',           label: '會員中心',  icon: '⊞', exact: true },
  { href: '/account/orders',    label: '訂單紀錄',  icon: '📋' },
  { href: '/account/profile',   label: '個人資料',  icon: '👤' },
  { href: '/account/wishlist',  label: '收藏商品',  icon: '♥' },
]

export default function AccountSidebar() {
  const pathname = usePathname()
  const { user, logout } = useAuth()

  return (
    <aside className="rounded-xl p-5" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)' }}>
      {/* Avatar */}
      <div className="flex items-center gap-3 mb-5 pb-5" style={{ borderBottom: '1px solid var(--border)' }}>
        <div className="w-11 h-11 rounded-full flex items-center justify-center text-white font-bold text-base"
          style={{ background: 'linear-gradient(135deg,#f97316,#ea580c)' }}>
          {user?.name?.charAt(0)?.toUpperCase() ?? 'U'}
        </div>
        <div className="min-w-0">
          <p className="text-white text-sm font-medium truncate">{user?.name}</p>
          <p className="text-[11px] truncate" style={{ color: 'var(--text-muted)' }}>{user?.email}</p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex flex-col gap-0.5">
        {links.map(l => {
          const active = l.exact ? pathname === l.href : pathname.startsWith(l.href)
          return (
            <Link key={l.href} href={l.href}
              className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-xs font-medium transition-all duration-200"
              style={{
                background: active ? 'rgba(249,115,22,0.1)' : 'transparent',
                color: active ? 'var(--accent)' : 'var(--text-muted)',
                border: active ? '1px solid rgba(249,115,22,0.15)' : '1px solid transparent',
              }}
            >
              <span className="text-base leading-none">{l.icon}</span>
              {l.label}
            </Link>
          )
        })}
        <button
          onClick={logout}
          className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-xs font-medium mt-2 text-left transition-colors duration-200"
          style={{ color: 'var(--text-ghost)', borderTop: '1px solid var(--border)', paddingTop: '12px' }}
          onMouseEnter={e => ((e.currentTarget as HTMLElement).style.color = '#f87171')}
          onMouseLeave={e => ((e.currentTarget as HTMLElement).style.color = 'var(--text-ghost)')}
        >
          <span className="text-base leading-none">⏏</span>
          登出
        </button>
      </nav>
    </aside>
  )
}
