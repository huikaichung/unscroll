import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Unscroll - Subscribe. Digest. Focus.',
  description: 'A productivity tool for intentional content consumption. No algorithms, no infinite scroll.',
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
