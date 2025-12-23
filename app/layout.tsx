import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'bypesanteur | Physician. Builder. Creator.',
  description: 'Discussing and building AI that actually helps. A radiologist creating AI tools and educational content for healthcare providers.',
  keywords: ['healthcare AI', 'medical AI', 'radiology', 'physician', 'AI tools', 'health tech'],
  authors: [{ name: 'Pesanteur' }],
  openGraph: {
    title: 'bypesanteur | Physician. Builder. Creator.',
    description: 'Discussing and building AI that actually helps.',
    url: 'https://bypesanteur.com',
    siteName: 'bypesanteur',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'bypesanteur | Physician. Builder. Creator.',
    description: 'Discussing and building AI that actually helps.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        {children}
      </body>
    </html>
  )
}
