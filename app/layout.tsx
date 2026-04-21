import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

export const metadata: Metadata = {
  title: 'Centre Commercial Multiservices – Tous vos besoins en un lieu',
  description:
    "Le Centre Commercial Multiservices réunit alimentation, mode, fitness et santé en un seul espace. Réservez votre stand dès aujourd'hui.",
  keywords: ['centre commercial', 'stands', 'vivrier', 'textile', 'fitness', 'médical'],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" className={inter.variable}>
      <body className="min-h-screen flex flex-col antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
