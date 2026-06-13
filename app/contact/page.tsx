'use client'

import { useState } from 'react'
import { PageHero, PageContainer, FormInput, FormTextarea, Button } from '@/components/ui'
import { siteConfig } from '@/lib/site-config'

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', subject: '', message: '' })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [done, setDone] = useState(false)
  const [loading, setLoading] = useState(false)

  const validate = () => {
    const e: Record<string, string> = {}
    if (!form.name.trim())    e.name    = '請填寫姓名'
    if (!form.phone.trim())   e.phone   = '請填寫電話'
    if (!form.message.trim()) e.message = '請填寫詢問內容'
    setErrors(e)
    return !Object.keys(e).length
  }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setLoading(true)
    await new Promise(r => setTimeout(r, 700))
    setLoading(false)
    setDone(true)
  }

  const f = (k: keyof typeof form) => ({
    value: form[k],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm(p => ({ ...p, [k]: e.target.value })),
    error: errors[k],
  })

  const contactItems = [
    { icon: '📍', label: '地址', value: siteConfig.address, href: siteConfig.googleMapUrl, external: true },
    { icon: '📞', label: '電話', value: siteConfig.phone, href: `tel:${siteConfig.phone}`, external: false },
    { icon: '✉', label: 'Email', value: siteConfig.email, href: `mailto:${siteConfig.email}`, external: false },
    { icon: '💬', label: 'LINE', value: siteConfig.lineId, href: siteConfig.lineUrl, external: true },
  ]

  return (
    <>
      <PageHero title="聯絡我們" eyebrow="CONTACT" subtitle="任何問題都歡迎與我們聯繫" />
      <PageContainer>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Form */}
          <div>
            {done ? (
              <div className="rounded-xl p-8 text-center" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)' }}>
                <div className="text-4xl mb-4">✅</div>
                <h3 className="text-white font-semibold mb-2">訊息已送出！</h3>
                <p className="text-sm mb-6" style={{ color: 'var(--text-muted)' }}>我們將於 1 個工作日內與您聯繫。</p>
                <button onClick={() => { setDone(false); setForm({ name: '', phone: '', email: '', subject: '', message: '' }) }}
                  className="text-xs transition-colors" style={{ color: 'var(--accent)' }}>再次留言</button>
              </div>
            ) : (
              <form onSubmit={submit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FormInput label="姓名 *" placeholder="請輸入姓名" {...f('name')} />
                  <FormInput label="電話 *" type="tel" placeholder="09XX-XXXXXX" {...f('phone')} />
                </div>
                <FormInput label="Email（選填）" type="email" placeholder="your@email.com" {...f('email')} />
                <div>
                  <label className="block text-xs font-medium mb-1.5" style={{ color: 'var(--text-secondary)' }}>詢問主題</label>
                  <select value={form.subject} onChange={e => setForm(p => ({ ...p, subject: e.target.value }))}
                    className="w-full rounded-lg px-4 py-2.5 text-sm text-white outline-none"
                    style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-light)' }}>
                    <option value="">請選擇主題</option>
                    <option value="purchase">購車詢問</option>
                    <option value="rental">租車詢問</option>
                    <option value="repair">維修保養</option>
                    <option value="other">其他</option>
                  </select>
                </div>
                <FormTextarea label="詢問內容 *" placeholder="請詳細描述您的需求…" rows={5} {...f('message')} />
                <Button type="submit" size="lg" className="w-full" loading={loading}>送出訊息</Button>
              </form>
            )}
          </div>

          {/* Info */}
          <div className="space-y-5">
            <div className="rounded-xl p-5" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)' }}>
              <p className="text-white font-semibold text-sm mb-4">聯絡資訊</p>
              <div className="space-y-4">
                {contactItems.map(c => (
                  <a key={c.label} href={c.href} target={c.external ? '_blank' : undefined} rel="noopener noreferrer"
                    className="flex gap-3 group">
                    <span className="text-base flex-shrink-0 mt-0.5">{c.icon}</span>
                    <div>
                      <p className="text-[11px]" style={{ color: 'var(--text-muted)' }}>{c.label}</p>
                      <p className="text-sm group-hover:text-white transition-colors" style={{ color: 'var(--text-secondary)' }}>{c.value}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            <div className="rounded-xl p-5" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)' }}>
              <p className="text-white font-semibold text-sm mb-3">營業時間</p>
              {[
                ['週一至週五', '10:00 – 19:00'],
                ['週六至週日', '10:00 – 19:00'],
                ['國定假日', '請來電確認'],
              ].map(([d, t]) => (
                <div key={d} className="flex justify-between text-xs py-1.5" style={{ borderBottom: '1px solid var(--border)' }}>
                  <span style={{ color: 'var(--text-muted)' }}>{d}</span>
                  <span style={{ color: d === '國定假日' ? 'var(--text-muted)' : 'var(--text-secondary)' }}>{t}</span>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <a href={siteConfig.lineUrl} target="_blank" rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-medium text-white transition-all duration-200 hover:brightness-110"
                style={{ background: 'linear-gradient(135deg,#22c55e,#16a34a)' }}>
                <span>💬</span> LINE
              </a>
              <a href={siteConfig.facebook} target="_blank" rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-medium text-white transition-all duration-200 hover:brightness-110"
                style={{ background: 'rgba(59,130,246,0.2)', border: '1px solid rgba(59,130,246,0.3)' }}>
                <span>📘</span> Facebook
              </a>
            </div>
          </div>
        </div>
      </PageContainer>
    </>
  )
}
