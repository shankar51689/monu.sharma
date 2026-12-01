import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3001'),
  title: 'Monu Sharma — Mobile App Developer',
  description: 'Mobile Application Developer with 5 years of experience building scalable applications using Android (Kotlin, Java), Flutter, and React Native.',
  keywords: ['Mobile Developer', 'Android', 'Flutter', 'React Native', 'Kotlin', 'Portfolio'],
  authors: [{ name: 'Monu Sharma' }],
  openGraph: {
    title: 'Monu Sharma — Mobile App Developer',
    description: 'Android, Flutter and React Native apps for government services and POS terminals.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Runs before paint: enables reveal animations and applies the saved or system theme (no flash) */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){var d=document.documentElement;d.classList.add('js');var t=null;try{t=localStorage.getItem('theme')}catch(e){}if(t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches))d.classList.add('dark')})()",
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,600;12..96,700&family=Instrument+Sans:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-paper text-ink font-body">{children}</body>
    </html>
  )
}
