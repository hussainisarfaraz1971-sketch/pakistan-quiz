import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap',
  fallback: ['system-ui', 'arial']
})

export const metadata: Metadata = {
  title: 'Pakistan Quiz Game for Kids',
  description: 'A fun and educational quiz game about Pakistan for kids aged 7-12',
  keywords: 'Pakistan, quiz, kids, education, geography, history',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="min-h-screen bg-gradient-to-br from-green-500 via-green-600 to-green-700">
          {children}
        </div>
      </body>
    </html>
  )
}
