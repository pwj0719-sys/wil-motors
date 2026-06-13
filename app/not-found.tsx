import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-5 pt-16" style={{ background: 'var(--bg-base)' }}>
      <div className="text-center">
        <div className="text-[120px] font-black leading-none mb-4" style={{ color: 'var(--text-ghost)' }}>404</div>
        <h1 className="text-white text-2xl font-bold mb-2">頁面不存在</h1>
        <p className="text-sm mb-8" style={{ color: 'var(--text-muted)' }}>您找的頁面可能已移除或網址有誤</p>
        <Link href="/"
          className="inline-flex items-center px-6 py-3 rounded-lg text-sm font-medium text-white transition-all duration-200 hover:brightness-110"
          style={{ background: 'linear-gradient(135deg,#f97316,#ea580c)' }}>
          返回首頁
        </Link>
      </div>
    </div>
  )
}
