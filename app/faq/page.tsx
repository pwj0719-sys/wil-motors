'use client'

import { useState } from 'react'
import { PageHero, PageContainer } from '@/components/ui'
import { getFaqByCategory } from '@/lib/utils'

export default function FaqPage() {
  const cats = getFaqByCategory()
  const [openId, setOpenId] = useState<string | null>(null)

  return (
    <>
      <PageHero title="常見問題" eyebrow="FAQ" subtitle="找不到答案？歡迎直接聯絡我們" />
      <PageContainer className="max-w-3xl mx-auto">
        {Object.entries(cats).map(([cat, faqs]) => (
          <div key={cat} className="mb-8">
            <p className="text-[11px] font-semibold tracking-[0.2em] uppercase mb-4 pb-3"
              style={{ color: 'var(--accent)', borderBottom: '1px solid var(--border)' }}>{cat}</p>
            <div className="space-y-2">
              {faqs.map(faq => (
                <div key={faq.id} className="rounded-xl overflow-hidden transition-all duration-200"
                  style={{ background: 'var(--bg-elevated)', border: `1px solid ${openId === faq.id ? 'rgba(249,115,22,0.25)' : 'var(--border)'}` }}>
                  <button className="w-full text-left px-5 py-4 flex items-center justify-between gap-4"
                    onClick={() => setOpenId(openId === faq.id ? null : faq.id)}>
                    <span className="text-white text-sm font-medium">{faq.question}</span>
                    <svg xmlns="http://www.w3.org/2000/svg" className={`w-4 h-4 flex-shrink-0 transition-transform duration-200 ${openId === faq.id ? 'rotate-180' : ''}`}
                      style={{ color: 'var(--text-muted)' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7"/>
                    </svg>
                  </button>
                  {openId === faq.id && (
                    <div className="px-5 pb-4 pt-2 text-sm leading-relaxed"
                      style={{ color: 'var(--text-secondary)', borderTop: '1px solid var(--border)' }}>
                      {faq.answer}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </PageContainer>
    </>
  )
}
