'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/context/AuthContext'
import { FormInput, Button } from '@/components/ui'

export default function RegisterPage() {
  const router = useRouter()
  const { register } = useAuth()
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirm: '' })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(false)

  const validate = () => {
    const e: Record<string, string> = {}
    if (!form.name.trim())         e.name    = '請填寫姓名'
    if (!form.email.includes('@')) e.email   = '請填寫有效 Email'
    if (form.password.length < 6)  e.password = '密碼至少 6 個字元'
    if (form.password !== form.confirm) e.confirm = '兩次密碼不符'
    setErrors(e)
    return !Object.keys(e).length
  }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setLoading(true)
    const r = await register(form.name, form.email, form.password, form.phone)
    setLoading(false)
    if (r.success) router.push('/account')
    else setErrors({ email: r.error ?? '註冊失敗' })
  }

  const f = (k: keyof typeof form) => ({
    value: form[k],
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => setForm(p => ({ ...p, [k]: e.target.value })),
    error: errors[k],
  })

  return (
    <div className="min-h-screen flex items-center justify-center px-5 py-20 pt-16" style={{ background: 'var(--bg-base)' }}>
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4"
            style={{ background: 'linear-gradient(135deg,#f97316,#ea580c)', boxShadow: '0 0 24px rgba(249,115,22,0.3)' }}>
            <span className="text-white font-black text-lg">W</span>
          </div>
          <h1 className="text-white text-xl font-bold">會員註冊</h1>
          <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>加入 WIL MOTORS 會員</p>
        </div>
        <form onSubmit={submit} className="rounded-xl p-6 space-y-4"
          style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)' }}>
          <FormInput label="姓名 *" placeholder="請輸入姓名" {...f('name')} />
          <FormInput label="電子郵件 *" type="email" placeholder="your@email.com" {...f('email')} />
          <FormInput label="電話（選填）" type="tel" placeholder="09XX-XXXXXX" {...f('phone')} />
          <FormInput label="密碼 *" type="password" placeholder="至少 6 個字元" {...f('password')} />
          <FormInput label="確認密碼 *" type="password" placeholder="再次輸入密碼" {...f('confirm')} />
          <Button type="submit" size="lg" className="w-full" loading={loading}>建立帳號</Button>
        </form>
        <p className="text-center text-xs mt-4" style={{ color: 'var(--text-muted)' }}>
          已有帳號？{' '}
          <Link href="/login" style={{ color: 'var(--accent)' }}>立即登入</Link>
        </p>
      </div>
    </div>
  )
}
