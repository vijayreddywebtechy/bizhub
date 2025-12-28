import { ReactNode } from 'react'
import Footer from './Footer'
import Header from '@/components/headerComponents/Header'

type MainLayoutProps = {
  children: ReactNode
}

export default function MainLayout({ children }: MainLayoutProps) {
  return (
    <div className="flex flex-col min-h-screen">
      <div className="sticky top-0 z-50">
        <Header />
      </div>
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  )
}
