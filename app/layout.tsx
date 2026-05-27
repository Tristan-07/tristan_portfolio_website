import type { Metadata } from 'next'
import './globals.css'
import { ThemeProvider } from '@/components/ThemeProvider'

export const metadata: Metadata = {
  title: 'Julianne Tristan Dequina | Full Stack Developer & Creative Designer',
  description: 'Professional Full Stack Developer and Creative Designer specializing in web development, UI/UX design, branding, and digital solutions. Turning ideas into modern digital experiences that grow brands.',
  keywords: ['Full Stack Developer', 'UI/UX Designer', 'Web Development', 'Branding', 'Digital Marketing', 'Portfolio'],
  authors: [{ name: 'Julianne Tristan Dequina' }],
  openGraph: {
    title: 'Julianne Tristan Dequina | Full Stack Developer & Creative Designer',
    description: 'Professional Full Stack Developer and Creative Designer. Turning ideas into modern digital experiences.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-light-100 dark:bg-dark-100 text-gray-900 dark:text-white min-h-screen transition-colors">
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
