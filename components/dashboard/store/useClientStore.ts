'use client'

import { useEffect, useMemo, useState } from 'react'

type Status = 'new' | 'in_progress' | 'waiting_feedback' | 'done'

export type Interaction = {
  id: string
  clientName: string
  projectName: string
  channel: 'Upwork' | 'Email' | 'Chat'
  messageSnippet: string
  status: Status
  nextFollowUpAt?: string
  createdAt?: number
}

export type Profile = {
  name: string
  title: string
  tagline: string
  location: string
  email: string
  phone: string
  facebookUrl: string
  heroImagePath: string
}

const interactionsKey = 'dashboardInteractions'

const defaultProfile: Profile = {
  name: 'Julianne Tristan Dequina',
  title: 'Full Stack Web Developer & Creative Designer',
  tagline:
    'Turning ideas into modern digital experiences that grow brands, attract customers, and create impact.',
  location: 'Veruela, Agusan del Sur',
  email: 'sallydequina4@gmail.com',
  phone: '09262944465',
  facebookUrl: 'https://facebook.com',
  heroImagePath: '/photo_2025-10-09_14-17-09.jpg',
}

export function useClientStore() {
  const [interactions, setInteractions] = useState<Interaction[]>([])
  const [profile, setProfile] = useState<Profile>(defaultProfile)

  useEffect(() => {
    // Interactions
    try {
      const raw = localStorage.getItem(interactionsKey)
      if (raw) setInteractions(JSON.parse(raw))
    } catch {}

    // Profile
    try {
      const rawP = localStorage.getItem('profileDraft')
      if (rawP) setProfile({ ...defaultProfile, ...JSON.parse(rawP) })
    } catch {}
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem(interactionsKey, JSON.stringify(interactions))
    } catch {}
  }, [interactions])

  const api = useMemo(() => {
    return {
      interactions,
      addInteraction: (draft: Omit<Interaction, 'id' | 'createdAt'>) => {
        const next: Interaction = {
          ...draft,
          id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
          createdAt: Date.now(),
        }
        setInteractions((prev) => [next, ...prev])
      },
      updateInteraction: (id: string, next: Partial<Interaction>) => {
        setInteractions((prev) =>
          prev.map((x) => (x.id === id ? { ...x, ...next } : x))
        )
      },
      removeInteraction: (id: string) => {
        setInteractions((prev) => prev.filter((x) => x.id !== id))
      },
      profile,
      setProfile,
    }
  }, [interactions, profile])

  return api
}

