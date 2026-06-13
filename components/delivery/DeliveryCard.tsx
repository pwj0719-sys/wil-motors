'use client'

import Link from 'next/link'
import Image from 'next/image'
import type { Delivery } from '@/types'
import { formatDate } from '@/lib/utils'

export default function DeliveryCard({ delivery }: { delivery: Delivery }) {
  return (
    <Link
      href={`/deliveries/${delivery.slug}`}
      className="group flex flex-col overflow-hidden rounded-xl transition-all duration-300 hover:-translate-y-1"
      style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)' }}
      onMouseEnter={e => (e.currentTarget as HTMLElement).style.borderColor = 'rgba(249,115,22,0.25)'}
      onMouseLeave={e => (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)'}
    >
      <div className="relative aspect-video overflow-hidden" style={{ background: 'var(--bg-overlay)' }}>
        <Image src={delivery.images[0] ?? '/images/placeholder.svg'} alt={delivery.customerName}
          fill className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width:640px) 100vw,(max-width:1024px) 50vw,33vw" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"/>
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <p className="text-white font-medium text-sm">{delivery.vehicleName}</p>
          {delivery.vehicleModel && <p className="text-neutral-300 text-xs">{delivery.vehicleModel}</p>}
        </div>
      </div>
      <div className="p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-white text-sm font-medium">{delivery.customerName}</span>
          <span className="text-[11px]" style={{ color: 'var(--text-muted)' }}>{formatDate(delivery.deliveryDate)}</span>
        </div>
        {delivery.testimonial && (
          <p className="text-xs leading-relaxed line-clamp-2 italic" style={{ color: 'var(--text-muted)' }}>
            「{delivery.testimonial}」
          </p>
        )}
      </div>
    </Link>
  )
}
