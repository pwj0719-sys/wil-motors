import Link from 'next/link'
import { siteConfig } from '@/lib/site-config'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer style={{ background: 'var(--bg-surface)', borderTop: '1px solid var(--border)' }}>
      {/* CTA strip */}
      <div style={{ borderBottom: '1px solid var(--border)' }}>
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <p className="text-white font-bold text-lg">準備好找您的愛車了嗎？</p>
            <p className="text-sm mt-0.5" style={{ color: 'var(--text-muted)' }}>LINE 一鍵諮詢，銘旺專業顧問即時回覆</p>
          </div>
          <a
            href={siteConfig.lineUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0 flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-medium text-white transition-all duration-200 hover:brightness-110"
            style={{ background: 'linear-gradient(135deg,#22c55e,#16a34a)' }}
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M19.365 9.863c.349 0 .63.285.63.63 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.627-.63h2.386c.349 0 .63.285.63.63 0 .349-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.596-.064.021-.133.031-.199.031-.211 0-.391-.09-.51-.25l-2.443-3.317v2.94c0 .344-.279.629-.631.629-.346 0-.626-.285-.626-.629V8.108c0-.27.173-.51.43-.595.06-.023.136-.033.194-.033.195 0 .375.104.495.254l2.462 3.33V8.108c0-.345.282-.63.63-.63.345 0 .63.285.63.63v4.771zm-5.741 0c0 .344-.282.629-.631.629-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.627-.63.349 0 .631.285.631.63v4.771zm-2.466.629H4.917c-.345 0-.63-.285-.63-.629V8.108c0-.345.285-.63.63-.63.348 0 .63.285.63.63v4.141h1.756c.348 0 .629.283.629.63 0 .344-.281.629-.629.629M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314"/>
            </svg>
            LINE 諮詢
          </a>
        </div>
      </div>

      {/* Main grid */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Brand */}
        <div className="lg:col-span-1">
          <div className="flex items-center gap-2.5 mb-4">
            <div
              className="w-8 h-8 flex items-center justify-center rounded-sm"
              style={{ background: 'linear-gradient(135deg,#f97316,#ea580c)' }}
            >
              <span className="text-white font-black text-sm">W</span>
            </div>
            <div className="leading-none">
              <div className="text-white font-bold text-sm">WIL MOTORS</div>
              <div className="text-[10px] tracking-[0.2em]" style={{ color: 'var(--accent)' }}>機車行</div>
            </div>
          </div>
          <p className="text-xs leading-relaxed mb-4" style={{ color: 'var(--text-muted)' }}>
            {siteConfig.tagline}
          </p>
          <div className="flex gap-3">
            {[
              { label: 'FB', href: siteConfig.facebook },
              { label: 'IG', href: siteConfig.instagram },
              { label: 'LINE', href: siteConfig.lineUrl },
            ].map(s => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs px-2.5 py-1 rounded-md border transition-colors duration-200 hover:border-orange-500/40 hover:text-white"
                style={{ color: 'var(--text-muted)', borderColor: 'var(--border-light)' }}
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>

        {/* Quick links */}
        <div>
          <p className="text-white text-xs font-semibold mb-4 tracking-widest uppercase">快速連結</p>
          <ul className="space-y-2">
            {[
              { href: '/products', label: '商品目錄' },
              { href: '/news', label: '最新消息' },
              { href: '/deliveries', label: '交車紀錄' },
              { href: '/faq', label: '常見問題' },
              { href: '/contact', label: '聯絡我們' },
            ].map(l => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="text-xs transition-colors duration-200 hover:text-white"
                  style={{ color: 'var(--text-muted)' }}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Member */}
        <div>
          <p className="text-white text-xs font-semibold mb-4 tracking-widest uppercase">會員服務</p>
          <ul className="space-y-2">
            {[
              { href: '/login', label: '會員登入' },
              { href: '/register', label: '會員註冊' },
              { href: '/account', label: '會員中心' },
              { href: '/account/orders', label: '訂單紀錄' },
              { href: '/account/wishlist', label: '收藏商品' },
            ].map(l => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="text-xs transition-colors duration-200 hover:text-white"
                  style={{ color: 'var(--text-muted)' }}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <p className="text-white text-xs font-semibold mb-4 tracking-widest uppercase">聯絡資訊</p>
          <ul className="space-y-3">
            {[
              { icon: '📍', text: siteConfig.address, href: siteConfig.googleMapUrl },
              { icon: '📞', text: siteConfig.phone, href: `tel:${siteConfig.phone}` },
              { icon: '✉', text: siteConfig.email, href: `mailto:${siteConfig.email}` },
              { icon: '💬', text: `LINE: ${siteConfig.lineId}`, href: siteConfig.lineUrl },
            ].map((c, i) => (
              <li key={i}>
                <a
                  href={c.href}
                  target={i === 0 || i === 3 ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="flex gap-2 text-xs transition-colors duration-200 hover:text-white"
                  style={{ color: 'var(--text-muted)' }}
                >
                  <span className="flex-shrink-0">{c.icon}</span>
                  <span>{c.text}</span>
                </a>
              </li>
            ))}
            <li className="pt-1">
              <p className="text-xs" style={{ color: 'var(--text-ghost)' }}>每日 10:00 – 19:00</p>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ borderTop: '1px solid var(--border)' }}>
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-[11px]" style={{ color: 'var(--text-ghost)' }}>
            © {year} WIL MOTORS 版權所有
          </p>
          <p className="text-[11px]" style={{ color: 'var(--text-ghost)' }}>
            {siteConfig.address}
          </p>
        </div>
      </div>
    </footer>
  )
}
