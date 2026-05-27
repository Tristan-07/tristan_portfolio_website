'use client'

import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import {
  CheckCircle,
  Clock,
  MessageCircle,
  Plus,
  Trash2,
} from 'lucide-react'
import { useClientStore } from './store/useClientStore'


type Status = 'new' | 'in_progress' | 'waiting_feedback' | 'done'

type InteractionDraft = {
  clientName: string
  projectName: string
  channel: 'Upwork' | 'Email' | 'Chat'
  messageSnippet: string
  status: Status
  nextFollowUpAt: string
}

const initialDraft: InteractionDraft = {
  clientName: '',
  projectName: '',
  channel: 'Upwork',
  messageSnippet: '',
  status: 'new',
  nextFollowUpAt: '',
}

export default function ClientInteractionTracker() {
  const { interactions, addInteraction, updateInteraction, removeInteraction } =
    useClientStore()

  const [draft, setDraft] = useState<InteractionDraft>(initialDraft)
  const [filter, setFilter] = useState<'all' | Status>('all')

  const filtered = useMemo(() => {
    if (filter === 'all') return interactions
    return interactions.filter((x) => x.status === filter)
  }, [filter, interactions])

  return (
    <div className="grid lg:grid-cols-5 gap-6">
      <div className="lg:col-span-2">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-6 rounded-3xl glass gradient-border"
        >
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-white font-bold text-xl">Add interaction</h2>
              <p className="text-gray-400 text-sm mt-1">
                Track messages, status, and follow-up dates.
              </p>
            </div>
            <div className="p-3 rounded-2xl glass">
              <Plus className="w-5 h-5 text-primary-500" />
            </div>
          </div>

          <div className="mt-6 space-y-4">
            <Field label="Client name">
              <input
                value={draft.clientName}
                onChange={(e) => setDraft((d) => ({ ...d, clientName: e.target.value }))}
                className="input-field"
                placeholder="e.g., Sarah Johnson"
              />
            </Field>

            <Field label="Project name">
              <input
                value={draft.projectName}
                onChange={(e) => setDraft((d) => ({ ...d, projectName: e.target.value }))}
                className="input-field"
                placeholder="e.g., E-commerce platform"
              />
            </Field>

            <div className="grid grid-cols-2 gap-4">
              <Field label="Channel">
                <select
                  value={draft.channel}
                  onChange={(e) => setDraft((d) => ({ ...d, channel: e.target.value as any }))}
                  className="input-field"
                >
                  <option value="Upwork">Upwork</option>
                  <option value="Email">Email</option>
                  <option value="Chat">Chat</option>
                </select>
              </Field>
              <Field label="Status">
                <select
                  value={draft.status}
                  onChange={(e) => setDraft((d) => ({ ...d, status: e.target.value as Status }))}
                  className="input-field"
                >
                  <option value="new">New</option>
                  <option value="in_progress">In progress</option>
                  <option value="waiting_feedback">Waiting feedback</option>
                  <option value="done">Done</option>
                </select>
              </Field>
            </div>

            <Field label="Message snippet">
              <textarea
                value={draft.messageSnippet}
                onChange={(e) => setDraft((d) => ({ ...d, messageSnippet: e.target.value }))}
                className="input-field resize-none"
                placeholder="Short summary of what was discussed..."
                rows={4}
              />
            </Field>

            <Field label="Next follow-up (date & time)">
              <input
                type="datetime-local"
                value={draft.nextFollowUpAt}
                onChange={(e) => setDraft((d) => ({ ...d, nextFollowUpAt: e.target.value }))}
                className="input-field"
              />
            </Field>

            <button
              onClick={() => {
                if (!draft.clientName.trim() || !draft.projectName.trim()) return
                addInteraction(draft)
                setDraft(initialDraft)
              }}
              className="btn-primary w-full inline-flex items-center justify-center space-x-2"
            >
              <span>Save</span>
            </button>
          </div>
        </motion.div>
      </div>

      <div className="lg:col-span-3">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-6 rounded-3xl glass"
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h2 className="text-white font-bold text-xl">Interactions</h2>
              <p className="text-gray-400 text-sm mt-1">Stored locally in your browser.</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <FilterChip active={filter === 'all'} onClick={() => setFilter('all')}>
                All
              </FilterChip>
              <FilterChip
                active={filter === 'new'}
                onClick={() => setFilter('new')}
              >
                New
              </FilterChip>
              <FilterChip
                active={filter === 'in_progress'}
                onClick={() => setFilter('in_progress')}
              >
                In progress
              </FilterChip>
              <FilterChip
                active={filter === 'waiting_feedback'}
                onClick={() => setFilter('waiting_feedback')}
              >
                Feedback
              </FilterChip>
              <FilterChip
                active={filter === 'done'}
                onClick={() => setFilter('done')}
              >
                Done
              </FilterChip>
            </div>
          </div>

          <div className="mt-6 space-y-4">
            {filtered.length === 0 ? (
              <EmptyState />
            ) : (
              filtered
                .slice()
                .sort((a, b) => (b.createdAt ?? 0) - (a.createdAt ?? 0))
                .map((item) => (
                  <InteractionCard
                    key={item.id}
                    item={item}
                    onUpdate={(next) => updateInteraction(item.id, next)}
                    onRemove={() => removeInteraction(item.id)}
                  />
                ))
            )}
          </div>
        </motion.div>
      </div>
    </div>
  )
}

function Field({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <label className="block">
      <div className="text-gray-400 text-sm mb-2">{label}</div>
      {children}
    </label>
  )
}

function FilterChip({
  active,
  onClick,
  children,
}: {
  active: boolean
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-full text-xs sm:text-sm border transition-colors ${
        active
          ? 'bg-primary-500/20 text-primary-500 border-primary-500/50'
          : 'glass text-gray-300 border-white/10 hover:bg-white/10'
      }`}
    >
      {children}
    </button>
  )
}

function EmptyState() {
  return (
    <div className="p-6 rounded-2xl glass text-center">
      <MessageCircle className="w-10 h-10 text-primary-500 mx-auto" />
      <p className="text-white font-semibold mt-3">No interactions yet</p>
      <p className="text-gray-400 text-sm mt-1">Add one on the left to start tracking.</p>
    </div>
  )
}

function InteractionCard({
  item,
  onUpdate,
  onRemove,
}: {
  item: {
    id: string
    clientName: string
    projectName: string
    channel: 'Upwork' | 'Email' | 'Chat'
    messageSnippet: string
    status: Status
    nextFollowUpAt?: string
  }
  onUpdate: (next: Partial<any>) => void
  onRemove: () => void
}) {
  const followUpLabel = item.nextFollowUpAt
    ? `Follow-up: ${formatDateTime(item.nextFollowUpAt)}`
    : 'No follow-up set'

  return (
    <div className="p-5 rounded-3xl glass card-hover border border-white/10">
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-1">
          <p className="text-primary-500 text-sm">{item.channel}</p>
          <p className="text-white font-semibold text-lg">
            {item.clientName}
          </p>
          <p className="text-gray-400 text-sm">{item.projectName}</p>
        </div>

        <button
          onClick={onRemove}
          className="p-2 rounded-full glass hover:bg-white/10 transition-colors"
          aria-label="Delete"
        >
          <Trash2 className="w-4 h-4 text-gray-300" />
        </button>
      </div>

      <p className="text-gray-300 mt-3 text-sm leading-relaxed">
        {item.messageSnippet || '—'}
      </p>

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mt-4">
        <div className="flex items-center gap-2 text-gray-400 text-sm">
          <Clock className="w-4 h-4 text-accent-500" />
          <span>{followUpLabel}</span>
        </div>

        <div className="flex items-center gap-2">
          <select
            value={item.status}
            onChange={(e) => onUpdate({ status: e.target.value })}
            className="input-field"
            style={{ maxWidth: 220 }}
          >
            <option value="new">New</option>
            <option value="in_progress">In progress</option>
            <option value="waiting_feedback">Waiting feedback</option>
            <option value="done">Done</option>
          </select>
        </div>

        {item.status === 'done' && (
          <div className="flex items-center gap-2 text-primary-500 text-sm">
            <CheckCircle className="w-4 h-4" />
            Completed
          </div>
        )}
      </div>
    </div>
  )
}

function formatDateTime(value: string) {
  // value comes from datetime-local (YYYY-MM-DDTHH:mm)
  const d = new Date(value)
  if (Number.isNaN(d.getTime())) return value
  return d.toLocaleString()
}

