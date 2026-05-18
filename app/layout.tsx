import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { ThemeProvider } from '@/components/theme-provider'
import './globals.css'

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
})

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
})

export const metadata: Metadata = {
  title: 'Maryam Ashraf | Full Stack Web Developer',
  description: 'Results-driven Full Stack Developer specializing in React and NestJS, focused on scalable and high-performance web applications.',
  keywords: ['Full Stack Developer', 'React', 'NestJS', 'Web Developer', 'Pakistan', 'JavaScript', 'Node.js'],
  authors: [{ name: 'Maryam Ashraf' }],
  creator: 'Maryam Ashraf',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    title: 'Maryam Ashraf | Full Stack Web Developer',
    description: 'Results-driven Full Stack Developer specializing in React and NestJS, focused on scalable and high-performance web applications.',
    siteName: 'Maryam Ashraf Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Maryam Ashraf | Full Stack Web Developer',
    description: 'Results-driven Full Stack Developer specializing in React and NestJS, focused on scalable and high-performance web applications.',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f8fafc' },
    { media: '(prefers-color-scheme: dark)', color: '#0f172a' },
  ],
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="bg-background">
      <body className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
