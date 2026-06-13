'use client'

import { useState } from 'react'
import Link from 'next/link'
import { FormInput, Button } from '@/components/ui'

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)
  const [loading, setLoading] = useState(false)

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    setLoading(true)
    await new Promise(r => setTimeout(r, 700))
    setLoading(false)
    setDone(true)
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-5 pt-16" style={{ background: 'var(--bg-base)' }}>
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4"
            style={{ background: 'linear-gradient(135deg,#f97316,#ea580c)' }}>
            <span className="text-white font-black text-lg">W</span>
          </div>
          <h1 className="text-white text-xl font-bold">忘記密碼</h1>
          <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>輸入 Email 以重置密碼</p>
        </div>
        {done ? (
          <div className="rounded-xl p-6 text-center" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)' }}>
            <div className="text-3xl mb-4">📧</div>
            <h3 className="text-white font-medium mb-2 text-sm">已送出重置信件</h3>
            <p className="text-xs mb-5" style={{ color: 'var(--text-muted)' }}>如此 Email 已註冊，您將收到重置說明。</p>
            <Link href="/login"><Button variant="secondary" className="w-full">返回登入</Button></Link>
          </div>
        ) : (
          <form onSubmit={submit} className="rounded-xl p-6 space-y-4"
            style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)' }}>
            <FormInput label="電子郵件" type="email" placeholder="your@email.com" value={email} onChange={e => setEmail(e.target.value)} />
            <Button type="submit" size="lg" className="w-full" loading={loading}>發送重置連結</Button>
          </form>
        )}
        <p className="text-center mt-4">
          <Link href="/login" className="text-[11px]" style={{ color: 'var(--text-ghost)' }}>← 返回登入</Link>
        </p>
      </div>
    </div>
  )
}
