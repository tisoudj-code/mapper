import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Mapper - Field Mapper',
  description: 'Map and synchronize data tables between systems',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="nl">
      <body>{children}</body>
    </html>
  )
}

