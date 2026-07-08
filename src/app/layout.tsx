import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3001'),
  title: 'Monu Sharma — Mobile App Developer',
  description: 'Mobile Application Developer with 4+ years of experience building scalable applications using Android (Kotlin, Java), Flutter, and React Native.',
  keywords: ['Mobile Developer', 'Android', 'Flutter', 'React Native', 'Kotlin', 'Portfolio'],
  authors: [{ name: 'Monu Sharma' }],
  openGraph: {
    title: 'Monu Sharma — Mobile App Developer',
    description: 'Building scalable mobile applications for Government & Enterprise',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth overflow-x-hidden">
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link
          href="https://api.fontshare.com/v2/css?f[]=clash-display@200,300,400,500,600,700&f[]=cabinet-grotesk@100,200,300,400,500,700,800,900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="noise-overlay overflow-x-hidden">
        {children}
      </body>
    </html>
  )
}
