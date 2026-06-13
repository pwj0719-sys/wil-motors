import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import { CartProvider } from '@/context/CartContext'
import { AuthProvider } from '@/context/AuthContext'
import { siteConfig } from '@/lib/site-config'

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.siteNameEn} | ${siteConfig.siteName}`,
    template: `%s | ${siteConfig.siteNameEn}`,
  },
  description: `${siteConfig.siteName}（${siteConfig.siteNameEn}）— ${siteConfig.tagline}。台中機車專業服務，位於${siteConfig.address}。`,
  keywords: 'WIL MOTORS, WIL機車行, 機車, 台中機車, 機車零件, 安全帽, 租車, YAMAHA, KYMCO, SYM',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-TW" className="scroll-smooth">
      <body className="antialiased min-h-screen" style={{ background: 'var(--bg-base)', color: 'var(--text-primary)' }}>
        <AuthProvider>
          <CartProvider>
            <Header />
            <main className="min-h-screen">{children}</main>
            <Footer />
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  )
}

export const viewport = {
}
