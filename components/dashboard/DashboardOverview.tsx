'use client'

import { useMemo } from 'react'

import { motion } from 'framer-motion'
import { Briefcase, Clock, MessageCircle, User } from 'lucide-react'
import { useClientStore } from './store/useClientStore'

export default function DashboardOverview({
  onGoInteractions,
}: {
  onGoInteractions: () => void
}) {
  const { interactions } = useClientStore()

  const stats = useMemo(() => {
    const total = interactions.length
    const open = interactions.filter((x) => x.status !== 'done').length
    const dueSoon = interactions.filter((x) => {
      if (!x.nextFollowUpAt) return false
      const ms = new Date(x.nextFollowUpAt).getTime() - Date.now()
      return ms <= 1000 * 60 * 60 * 24 * 2 && ms >= 0
    }).length

    return { total, open, dueSoon }
  }, [interactions])

  return (
    <div className="grid md:grid-cols-3 gap-6">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="p-6 rounded-3xl glass card-hover"
      >
        <Briefcase className="w-8 h-8 text-primary-500 mb-4" />
        <p className="text-gray-400 text-sm">Total interactions</p>
        <p className="text-3xl font-bold text-white mt-2">{stats.total}</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="p-6 rounded-3xl glass card-hover"
      >
        <MessageCircle className="w-8 h-8 text-accent-500 mb-4" />
        <p className="text-gray-400 text-sm">Open items</p>
        <p className="text-3xl font-bold text-white mt-2">{stats.open}</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="p-6 rounded-3xl glass card-hover"
      >
        <Clock className="w-8 h-8 text-pink-500 mb-4" />
        <p className="text-gray-400 text-sm">Follow-up due (2 days)</p>
        <p className="text-3xl font-bold text-white mt-2">{stats.dueSoon}</p>
      </motion.div>

      <div className="md:col-span-3">
        <div className="p-6 rounded-3xl glass gradient-border">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-white font-semibold text-lg">Next actions</p>
              <p className="text-gray-400 text-sm mt-1">
                Keep your client pipeline moving by tracking status + follow-ups.
              </p>
            </div>
            <button
              onClick={onGoInteractions}
              className="btn-primary px-5 py-2 text-sm"
            >
              Manage interactions
            </button>
          </div>

          <div className="mt-6 grid md:grid-cols-2 gap-4">
            <MiniRow icon={User} label="Pipeline focus" value="Follow-ups + status" />
            <MiniRow icon={Briefcase} label="Projects" value="Track per client" />
          </div>
        </div>
      </div>
    </div>
  )
}

function MiniRow({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<any>
  label: string
  value: string
}) {
  return (
    <div className="p-4 rounded-2xl glass card-hover flex items-center gap-3">
      <Icon className="w-5 h-5 text-primary-500" />
      <div>
        <p className="text-gray-400 text-sm">{label}</p>
        <p className="text-white font-medium">{value}</p>
      </div>
    </div>
  )
}

