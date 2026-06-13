'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/context/AuthContext'
import AccountSidebar from '@/components/auth/AccountSidebar'
import { PageContainer, PageHero, FormInput, Button } from '@/components/ui'

export default function ProfilePage() {
  const { user, isAuthenticated, isLoading, updateProfile } = useAuth()
  const router = useRouter()
  useEffect(() => { if (!isLoading && !isAuthenticated) router.push('/login') }, [isLoading, isAuthenticated, router])
  const [form, setForm] = useState({ name: '', phone: '', address: '' })
  const [saved, setSaved] = useState(false)
  useEffect(() => { if (user) setForm({ name: user.name, phone: user.phone ?? '', address: user.address ?? '' }) }, [user])
  if (isLoading || !user) return null

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    updateProfile(form)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const f = (k: keyof typeof form) => ({
    value: form[k],
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => setForm(p => ({ ...p, [k]: e.target.value })),
  })

  return (
    <>
      <PageHero title="個人資料" eyebrow="PROFILE" />
      <PageContainer>
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <AccountSidebar />
          <div className="lg:col-span-3">
            <form onSubmit={submit} className="rounded-xl p-6 space-y-5 max-w-lg"
              style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)' }}>
              <p className="text-white font-semibold text-sm mb-1">基本資料</p>
              <FormInput label="姓名" placeholder="請輸入姓名" {...f('name')} />
              <div>
                <label className="block text-xs font-medium mb-1.5" style={{ color: 'var(--text-secondary)' }}>電子郵件</label>
                <input value={user.email} disabled
                  className="w-full rounded-lg px-4 py-2.5 text-xs"
                  style={{ background: 'var(--bg-base)', border: '1px solid var(--border)', color: 'var(--text-ghost)', cursor: 'not-allowed' }} />
                <p className="text-[11px] mt-1" style={{ color: 'var(--text-ghost)' }}>Email 不可修改</p>
              </div>
              <FormInput label="電話" type="tel" placeholder="09XX-XXXXXX" {...f('phone')} />
              <FormInput label="地址" placeholder="台中市…" {...f('address')} />
              <Button type="submit" size="lg">{saved ? '✓ 已儲存' : '儲存修改'}</Button>
            </form>
          </div>
        </div>
      </PageContainer>
    </>
  )
}
