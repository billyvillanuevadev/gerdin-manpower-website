import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Gerdin Manpower Inc. - Professional Recruitment Services',
  description: 'Your trusted partner in recruitment and manpower solutions. Connecting Filipino talent with global opportunities across Asia, Africa, and Europe.',
  keywords: ['manpower', 'recruitment', 'jobs', 'careers', 'philippines', 'overseas work'],
  authors: [{ name: 'Gerdin Manpower Inc.' }],
  openGraph: {
    title: 'Gerdin Manpower Inc.',
    description: 'Professional recruitment and manpower solutions',
    type: 'website',
    locale: 'en_US',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {/* Favicon */}
        <link rel="icon" type="image/x-icon" href="/assets/favicon/favicon.ico" />
        <link rel="icon" type="image/png" sizes="16x16" href="/assets/favicon/favicon-16x16.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/assets/favicon/favicon-32x32.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/assets/favicon/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="192x192" href="/assets/favicon/android-chrome-192x192.png" />
        <link rel="icon" type="image/png" sizes="512x512" href="/assets/favicon/android-chrome-512x512.png" />

        {/* Google Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Roboto:wght@100;300;400;500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-white font-sans antialiased">
        {children}
      </body>
    </html>
  )
}