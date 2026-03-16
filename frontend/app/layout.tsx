import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Task Management System',
  description: 'Manage caseworker tasks efficiently',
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
