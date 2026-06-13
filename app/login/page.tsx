'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/context/AuthContext'
import { FormInput, Button } from '@/components/ui'

export default function LoginPage() {
  const router = useRouter()
  const { login } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    if (!email || !password) { setError('請填寫所有欄位'); return }
    setLoading(true)
    const r = await login(email, password)
    setLoading(false)
    if (r.success) router.push('/account')
    else setError(r.error ?? '登入失敗')
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-5 pt-16" style={{ background: 'var(--bg-base)' }}>
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4"
            style={{ background: 'linear-gradient(135deg,#f97316,#ea580c)', boxShadow: '0 0 24px rgba(249,115,22,0.3)' }}>
            <span className="text-white font-black text-lg">W</span>
          </div>
          <h1 className="text-white text-xl font-bold">會員登入</h1>
          <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>歡迎回來，WIL MOTORS</p>
        </div>
        <form onSubmit={submit} className="rounded-xl p-6 space-y-4"
          style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)' }}>
          {error && (
            <div className="px-4 py-2.5 rounded-lg text-xs" style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', color: '#f87171' }}>
              {error}
            </div>
          )}
          <FormInput label="電子郵件" type="email" placeholder="your@email.com" value={email} onChange={e => setEmail(e.target.value)} />
          <FormInput label="密碼" type="password" placeholder="請輸入密碼" value={password} onChange={e => setPassword(e.target.value)} />
          <div className="text-right">
            <Link href="/forgot-password" className="text-xs transition-colors" style={{ color: 'var(--accent)' }}>忘記密碼？</Link>
          </div>
          <Button type="submit" size="lg" className="w-full" loading={loading}>登入</Button>
        </form>
        <p className="text-center text-xs mt-4" style={{ color: 'var(--text-muted)' }}>
          還沒帳號？{' '}
          <Link href="/register" className="transition-colors" style={{ color: 'var(--accent)' }}>立即註冊</Link>
        </p>
        <p className="text-center mt-3">
          <Link href="/" className="text-[11px] transition-colors" style={{ color: 'var(--text-ghost)' }}>← 返回首頁</Link>
        </p>
      </div>
    </div>
  )
}
