'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useRouter } from 'next/navigation'
import ClientInteractionTracker from '@/components/dashboard/ClientInteractionTracker'
import DashboardOverview from '@/components/dashboard/DashboardOverview'
import ProfileEditor from '@/components/dashboard/ProfileEditor'


type TabKey = 'overview' | 'interactions' | 'profile'

export default function DashboardPage() {
  const [tab, setTab] = useState<TabKey>('overview')
  const router = useRouter()

  // In case you later add auth, this keeps it centralized.
  // For now, the dashboard is open.

  return (
    <div className="space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">Dashboard</h1>
          <p className="text-gray-400 mt-1">
            Monitor all client interactions and update your profile in one place.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <TabButton active={tab === 'overview'} onClick={() => setTab('overview')}>
            Overview
          </TabButton>
          <TabButton
            active={tab === 'interactions'}
            onClick={() => setTab('interactions')}
          >
            Interactions
          </TabButton>
          <TabButton active={tab === 'profile'} onClick={() => setTab('profile')}>
            Edit Profile
          </TabButton>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {tab === 'overview' && (
          <motion.div
            key="overview"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            <DashboardOverview onGoInteractions={() => setTab('interactions')} />
          </motion.div>
        )}

        {tab === 'interactions' && (
          <motion.div
            key="interactions"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            <ClientInteractionTracker />
          </motion.div>
        )}

        {tab === 'profile' && (
          <motion.div
            key="profile"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            <ProfileEditor onDone={() => router.push('/')} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function TabButton({
  active,
  children,
  onClick,
}: {
  active: boolean
  children: React.ReactNode
  onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-full text-sm transition-colors border ${
        active
          ? 'bg-primary-500/20 text-primary-500 border-primary-500/50'
          : 'glass text-gray-300 border-white/10 hover:bg-white/10'
      }`}
    >
      {children}
    </button>
  )
}

