import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'AI Automate — AI Systems for Growing Businesses',
  description: 'We design and deploy AI agents, automation workflows, and vibe-coded systems for businesses that want to move faster without hiring slower.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">{children}</body>
    </html>
  )
}
