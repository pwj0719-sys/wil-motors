import { PageHero, PageContainer } from '@/components/ui'
import DeliveryCard from '@/components/delivery/DeliveryCard'
import { getAllDeliveries } from '@/lib/utils'
export const metadata = { title: '交車紀錄' }
export default function DeliveriesPage() {
  const deliveries = getAllDeliveries()
  return (
    <>
      <PageHero title="交車紀錄" eyebrow="DELIVERIES" subtitle="每一位客戶都是最好的見證" />
      <PageContainer>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {deliveries.map(d => <DeliveryCard key={d.id} delivery={d} />)}
        </div>
      </PageContainer>
    </>
  )
}
