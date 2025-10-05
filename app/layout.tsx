import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/contexts/ThemeContext'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Mohamed Latif - Software Developer',
  description: 'Full-stack developer specializing in Node.js, React, TypeScript, and cloud technologies. Based in Cairo, Egypt.',
  keywords: ['Mohamed Latif', 'Software Developer', 'Full Stack Developer', 'Node.js', 'React', 'TypeScript', 'Backend Developer'],
  authors: [{ name: 'Mohamed Latif' }],
  icons: {
    icon: '/icon.svg',
  },
  openGraph: {
    title: 'Mohamed Latif - Software Developer',
    description: 'Full-stack developer specializing in Node.js, React, TypeScript, and cloud technologies.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  )
}
