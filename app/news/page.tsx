import { PageHero, PageContainer } from '@/components/ui'
import NewsCard from '@/components/news/NewsCard'
import { getAllNews } from '@/lib/utils'
export const metadata = { title: '最新消息' }
export default function NewsPage() {
  const articles = getAllNews()
  return (
    <>
      <PageHero title="最新消息" eyebrow="NEWS" subtitle={`共 ${articles.length} 篇`} />
      <PageContainer>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {articles.map(a => <NewsCard key={a.id} article={a} />)}
        </div>
      </PageContainer>
    </>
  )
}
