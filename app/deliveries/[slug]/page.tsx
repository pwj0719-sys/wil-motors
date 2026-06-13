import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { getDeliveryBySlug, getAllDeliveries, formatDate } from '@/lib/utils'

export async function generateStaticParams() {
  return getAllDeliveries().map(d => ({ slug: d.slug }))
}

export default async function DeliveryDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const d = getDeliveryBySlug(slug)
  if (!d) notFound()

  return (
    <div className="pt-[60px] min-h-screen" style={{ background: 'var(--bg-base)' }}>
      <div className="py-2.5" style={{ borderBottom: '1px solid var(--border)' }}>
        <div className="max-w-4xl mx-auto px-5 sm:px-8 flex gap-2 text-xs" style={{ color: 'var(--text-muted)' }}>
          <Link href="/" className="hover:text-white transition-colors">首頁</Link>
          <span>/</span>
          <Link href="/deliveries" className="hover:text-white transition-colors">交車紀錄</Link>
          <span>/</span>
          <span className="text-white">{d.customerName}</span>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-5 sm:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div>
            <div className="relative aspect-square rounded-xl overflow-hidden mb-3" style={{ border: '1px solid var(--border)' }}>
              <Image src={d.images[0] ?? '/images/placeholder.svg'} alt={d.customerName}
                fill className="object-cover" sizes="50vw" priority />
            </div>
            {d.images.length > 1 && (
              <div className="flex gap-2">
                {d.images.slice(1).map((img, i) => (
                  <div key={i} className="relative w-20 h-20 rounded-lg overflow-hidden" style={{ border: '1px solid var(--border)' }}>
                    <Image src={img} alt="" fill className="object-cover" sizes="80px" />
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-col justify-center">
            <span className="inline-block text-[11px] font-semibold tracking-widest uppercase mb-3 w-fit"
              style={{ color: 'var(--accent)' }}>交車紀錄</span>
            <h1 className="text-white text-2xl sm:text-3xl font-bold tracking-tight mb-1">{d.vehicleName}</h1>
            {d.vehicleModel && <p className="text-sm mb-5" style={{ color: 'var(--text-muted)' }}>{d.vehicleModel}</p>}

            <div className="space-y-2 text-xs mb-6">
              <div className="flex gap-3">
                <span style={{ color: 'var(--text-muted)' }}>客戶姓名</span>
                <span className="text-white">{d.customerName}</span>
              </div>
              <div className="flex gap-3">
                <span style={{ color: 'var(--text-muted)' }}>交車日期</span>
                <span className="text-white">{formatDate(d.deliveryDate)}</span>
              </div>
            </div>

            {d.testimonial && (
              <div className="rounded-xl p-4" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)' }}>
                <p className="text-sm leading-relaxed italic" style={{ color: 'var(--text-secondary)' }}>
                  「{d.testimonial}」
                </p>
                <p className="text-[11px] mt-2" style={{ color: 'var(--text-muted)' }}>— {d.customerName}</p>
              </div>
            )}
          </div>
        </div>

        <div className="pt-5" style={{ borderTop: '1px solid var(--border)' }}>
          <Link href="/deliveries" className="text-xs transition-colors" style={{ color: 'var(--accent)' }}>← 返回交車紀錄</Link>
        </div>
      </div>
    </div>
  )
}
