import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { AppProvider } from './context/AppContext'
import { SessionProvider } from './components/SessionProvider'

// Optimize font loading - use system font fallback for faster loading
const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap',
  preload: false, // Disable preload to speed up initial render
  fallback: ['system-ui', 'arial'],
})

export const metadata: Metadata = {
  title: 'ProgressIQ - AI-Powered Goal Tracker',
  description: 'Track your goals, build habits, and achieve success with AI-powered insights',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'ProgressIQ',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  viewportFit: 'cover',
  themeColor: '#0ea5e9',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="manifest" href="/manifest.json" />
        <link rel="apple-touch-icon" href="/icon-192x192.png" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
      </head>
      <body className={inter.className}>
        <SessionProvider>
          <AppProvider>
            {children}
          </AppProvider>
        </SessionProvider>
      </body>
    </html>
  )
}

