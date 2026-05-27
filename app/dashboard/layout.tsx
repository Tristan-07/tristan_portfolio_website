import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Dashboard | Julianne Tristan Dequina',
  description: 'Track interactions with clients and edit profile.',
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-dark-100/80 backdrop-blur-lg">
        <div className="mx-auto max-w-7xl px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl glass" />
            <div>
              <p className="text-white font-semibold">Client Dashboard</p>
              <p className="text-gray-400 text-sm">Track • Monitor • Edit profile</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="px-4 py-2 rounded-full glass hover:bg-white/10 transition-colors text-sm text-gray-300"
            >
              Back to site
            </Link>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 py-8">
        {children}
      </div>
    </div>
  )
}

