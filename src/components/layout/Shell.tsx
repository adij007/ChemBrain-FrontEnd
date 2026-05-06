import { Header } from './Header'
import { PageContainer } from './PageContainer'

export function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-primary">
      <Header />
      <PageContainer>{children}</PageContainer>
    </div>
  )
}
