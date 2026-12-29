import type { Metadata } from 'next'
import './globals.css'
import Hero from '@/components/Hero';
import ContentWrapper from '@/components/ContentWrapper';
import ThemeSwitcher from '@/components/ThemeSwitcher';
import Visits from '@/components/Visits';
import { ThemeProvider } from '../context/ThemeContext';

// Bricolage Grotesque font configuration
const bricolageGrotesque = {
  className: 'font-bricolage',
  variable: '--font-bricolage'
}

export const metadata: Metadata = {
  metadataBase: new URL('https://tanujp.com'),
  title: 'tanuj palaspagar',
  description: 'Portfolio website of Tanuj Palaspagar, a Software Developer Engineer specializing in Algorithms, Databases, and Intelligent Systems.',
  keywords: ['Software Developer', 'Cloud Engineer', 'Backend Developer', 'Algorithms', 'Databases', 'Intelligent Systems'],
  authors: [{ name: 'Tanuj Palaspagar' }],
  openGraph: {
    title: 'Tanuj Palaspagar - Software Developer Engineer',
    description: 'Portfolio website of Tanuj Palaspagar, a Software Developer Engineer specializing in Algorithms, Databases, and Intelligent Systems.',
    type: 'website',
  },
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico', sizes: 'any' },
    ],
    apple: '/apple-touch-icon.png',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="h-full">
      <body className={`${bricolageGrotesque.className} font-expanded bg-[var(--background)] text-[var(--foreground)] h-full overflow-hidden antialiased`}>
        <ThemeProvider>
          <ThemeSwitcher />
          <Visits />
          
          {/* Mobile Layout (Portrait) - Refined spacing */}
          <div className="block lg:hidden h-full flex flex-col overflow-hidden">
            {/* Hero Section - Better proportions */}
            <div className="flex-shrink-0 px-6 pt-4 pb-4">
              <div className="flex items-center justify-center h-full">
                <Hero />
              </div>
            </div>
            
            {/* Content Section - Refined container */}
            <div className="flex-1 px-6 pb-6 min-h-0 relative">
              <div data-shell style={{ '--i': 3 } as React.CSSProperties} className="hero-in h-full bg-[var(--card-bg)] backdrop-blur-xl rounded-shell p-5 flex flex-col overflow-hidden shadow-main">
                <ContentWrapper />
              </div>
              {/* The scroll rail lives out here, on the page beside the panel, not inside it */}
              <div className="pointer-events-none absolute inset-0 px-6 pb-6">
                <div data-rail-anchor className="relative w-full h-full" />
              </div>
            </div>
          </div>

          {/* Desktop Layout (Landscape) - Refined spacing */}
          <div className="hidden lg:flex min-h-screen w-full h-screen">
            {/* Hero Section - Better proportions */}
            <div className="w-[38%] xl:w-[35%] flex-shrink-0 sticky top-0 h-screen">
              <div className="w-full h-full flex items-center justify-center px-8 xl:px-12">
                <Hero />
              </div>
            </div>
            
            {/* Content Section - Refined container */}
            <div className="flex-1 min-w-0 flex items-start justify-center px-8 xl:px-12 py-8 xl:py-12 h-full relative">
              <div data-shell style={{ '--i': 3 } as React.CSSProperties} className="hero-in w-full h-[calc(100vh-64px)] xl:h-[calc(100vh-96px)] bg-[var(--card-bg)] backdrop-blur-xl rounded-shell p-8 flex flex-col overflow-hidden shadow-main">
                <ContentWrapper />
              </div>
              {/* The scroll rail lives out here, on the page beside the panel, not inside it */}
              <div className="pointer-events-none absolute inset-0 px-8 xl:px-12 py-8 xl:py-12">
                <div data-rail-anchor className="relative w-full h-full" />
              </div>
            </div>
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}