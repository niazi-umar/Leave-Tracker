import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Leave Tracker',
  description: 'Simple leave tracking app for construction company',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
