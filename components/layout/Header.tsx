'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, useEffect } from 'react'
import { useCart } from '@/context/CartContext'
import { useAuth } from '@/context/AuthContext'
import { siteConfig } from '@/lib/site-config'

const navLinks = [
  { href: '/products', label: '商品' },
  { href: '/news', label: '消息' },
  { href: '/deliveries', label: '交車' },
  { href: '/faq', label: 'FAQ' },
  { href: '/contact', label: '聯絡' },
]

export default function Header() {
  const pathname  = usePathname()
  const { totalItems } = useCart()
  const { user, isAuthenticated, logout } = useAuth()
  const [open, setOpen]       = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20)
    fn()
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  useEffect(() => { setOpen(false) }, [pathname])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + '/')

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          background: scrolled
            ? 'rgba(5,5,5,0.92)'
            : 'transparent',
          backdropFilter: scrolled ? 'blur(20px) saturate(180%)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(20px) saturate(180%)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(255,255,255,0.05)' : 'none',
          boxShadow: scrolled ? '0 1px 40px rgba(0,0,0,0.4)' : 'none',
        }}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex items-center h-[60px] gap-6">

            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5 flex-shrink-0 group">
              <div
                className="w-8 h-8 flex items-center justify-center rounded-sm transition-all duration-300 group-hover:scale-105"
                style={{
                  background: 'linear-gradient(135deg, #f97316, #ea580c)',
                  boxShadow: '0 0 16px rgba(249,115,22,0.35)',
                }}
              >
                <span className="text-white font-black text-sm tracking-tight">W</span>
              </div>
              <div className="leading-none">
                <div className="text-white font-bold text-sm tracking-tight">WIL MOTORS</div>
                <div className="text-[10px] tracking-[0.2em] uppercase" style={{ color: 'var(--accent)' }}>
                  機車行
                </div>
              </div>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-1 flex-1 justify-center">
              {navLinks.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="relative px-4 py-2 text-sm font-medium transition-colors duration-200 rounded-md"
                  style={{
                    color: isActive(l.href) ? 'var(--accent)' : 'var(--text-secondary)',
                  }}
                  onMouseEnter={e => { if (!isActive(l.href)) (e.currentTarget as HTMLElement).style.color = 'var(--text-primary)' }}
                  onMouseLeave={e => { if (!isActive(l.href)) (e.currentTarget as HTMLElement).style.color = 'var(--text-secondary)' }}
                >
                  {l.label}
                  {isActive(l.href) && (
                    <span
                      className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-0.5 rounded-full"
                      style={{ background: 'var(--accent)' }}
                    />
                  )}
                </Link>
              ))}
            </nav>

            {/* Right cluster */}
            <div className="flex items-center gap-1 ml-auto lg:ml-0">
              {/* Cart */}
              <Link
                href="/cart"
                className="relative p-2.5 rounded-md transition-colors duration-200"
                style={{ color: 'var(--text-secondary)' }}
                onMouseEnter={e => ((e.currentTarget as HTMLElement).style.color = 'var(--text-primary)')}
                onMouseLeave={e => ((e.currentTarget as HTMLElement).style.color = 'var(--text-secondary)')}
                aria-label="購物車"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
                </svg>
                {totalItems > 0 && (
                  <span
                    className="absolute top-1 right-1 min-w-[16px] h-4 px-0.5 text-[10px] font-bold text-white rounded-full flex items-center justify-center"
                    style={{ background: 'var(--accent)' }}
                  >
                    {totalItems > 9 ? '9+' : totalItems}
                  </span>
                )}
              </Link>

              {/* Auth — desktop */}
              {isAuthenticated ? (
                <div className="hidden lg:flex items-center gap-2">
                  <Link
                    href="/account"
                    className="flex items-center gap-2 px-3 py-1.5 rounded-md text-sm transition-colors duration-200"
                    style={{ color: isActive('/account') ? 'var(--accent)' : 'var(--text-secondary)' }}
                    onMouseEnter={e => ((e.currentTarget as HTMLElement).style.color = 'var(--text-primary)')}
                    onMouseLeave={e => ((e.currentTarget as HTMLElement).style.color = isActive('/account') ? 'var(--accent)' : 'var(--text-secondary)')}
                  >
                    <span
                      className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white"
                      style={{ background: 'linear-gradient(135deg,#f97316,#ea580c)' }}
                    >
                      {user?.name?.charAt(0)?.toUpperCase() ?? 'U'}
                    </span>
                    <span className="text-xs">{user?.name}</span>
                  </Link>
                  <button
                    onClick={logout}
                    className="text-xs px-2 py-1 rounded transition-colors"
                    style={{ color: 'var(--text-muted)' }}
                    onMouseEnter={e => ((e.currentTarget as HTMLElement).style.color = 'var(--text-secondary)')}
                    onMouseLeave={e => ((e.currentTarget as HTMLElement).style.color = 'var(--text-muted)')}
                  >
                    登出
                  </button>
                </div>
              ) : (
                <div className="hidden lg:flex items-center gap-2">
                  <Link
                    href="/login"
                    className="px-3 py-1.5 text-sm rounded-md transition-colors duration-200"
                    style={{ color: 'var(--text-secondary)' }}
                    onMouseEnter={e => ((e.currentTarget as HTMLElement).style.color = 'var(--text-primary)')}
                    onMouseLeave={e => ((e.currentTarget as HTMLElement).style.color = 'var(--text-secondary)')}
                  >
                    登入
                  </Link>
                  <Link
                    href="/register"
                    className="px-4 py-1.5 text-sm font-medium text-white rounded-md transition-all duration-200 hover:brightness-110"
                    style={{ background: 'linear-gradient(135deg,#f97316,#ea580c)' }}
                  >
                    註冊
                  </Link>
                </div>
              )}

              {/* Mobile burger */}
              <button
                className="lg:hidden p-2.5 rounded-md transition-colors"
                style={{ color: 'var(--text-secondary)' }}
                onClick={() => setOpen(o => !o)}
                aria-label="選單"
              >
                <div className="w-5 h-5 flex flex-col justify-center gap-[5px]">
                  <span className={`block h-px bg-current transition-all duration-300 origin-center ${open ? 'rotate-45 translate-y-[6px]' : ''}`} />
                  <span className={`block h-px bg-current transition-all duration-300 ${open ? 'opacity-0 scale-x-0' : ''}`} />
                  <span className={`block h-px bg-current transition-all duration-300 origin-center ${open ? '-rotate-45 -translate-y-[6px]' : ''}`} />
                </div>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile overlay */}
      {open && (
        <div
          className="fixed inset-0 z-40 lg:hidden"
          style={{ background: 'rgba(5,5,5,0.97)', backdropFilter: 'blur(20px)' }}
        >
          <div className="flex flex-col h-full pt-[60px] px-6 pb-10">
            <nav className="flex flex-col gap-1 pt-6 flex-1">
              <Link href="/" className="py-3 text-sm border-b" style={{ color: 'var(--text-secondary)', borderColor: 'var(--border)' }}>
                首頁
              </Link>
              {navLinks.map(l => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="py-3 text-sm border-b"
                  style={{ color: isActive(l.href) ? 'var(--accent)' : 'var(--text-secondary)', borderColor: 'var(--border)' }}
                >
                  {l.label}
                </Link>
              ))}
              <div className="pt-4 flex flex-col gap-2">
                {isAuthenticated ? (
                  <>
                    <Link href="/account" className="py-3 text-sm" style={{ color: 'var(--text-secondary)' }}>
                      會員中心 ({user?.name})
                    </Link>
                    <button onClick={logout} className="py-2 text-sm text-left" style={{ color: 'var(--text-muted)' }}>
                      登出
                    </button>
                  </>
                ) : (
                  <>
                    <Link href="/login" className="py-3 text-sm" style={{ color: 'var(--text-secondary)' }}>會員登入</Link>
                    <Link href="/register" className="mt-2 text-center py-3 text-sm font-medium text-white rounded-lg" style={{ background: 'linear-gradient(135deg,#f97316,#ea580c)' }}>
                      立即註冊
                    </Link>
                  </>
                )}
              </div>
            </nav>
            <div className="text-center" style={{ color: 'var(--text-muted)', fontSize: '11px', letterSpacing: '0.15em' }}>
              WIL MOTORS — {siteConfig.address}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
