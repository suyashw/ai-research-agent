import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'AI Research Agent - Deep Research Assistant',
  description: 'A powerful research assistant that leverages OpenAI and Firecrawl to perform comprehensive web research',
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

