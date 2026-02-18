import type { Metadata } from 'next'
import { Suspense } from 'react'
import './globals.css'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'

export const metadata: Metadata = {
  title: 'InfidDod - Authentic Biryani House',
  description: 'Experience the royal taste of authentic Biryani at InfidDod Restaurant',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body>
        <Header />
        <main className="pt-20">
          <Suspense fallback={<div className="min-h-screen bg-[#fffbf2] flex items-center justify-center">
            <div className="text-center">
              <div className="w-16 h-16 border-4 border-[#f59e0b] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-gray-600">Loading...</p>
            </div>
          </div>}>
            {children}
          </Suspense>
        </main>
        <Footer />
      </body>
    </html>
  )
}